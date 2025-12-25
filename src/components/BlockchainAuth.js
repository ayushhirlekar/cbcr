'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ethers } from 'ethers';
import { 
  getReadContract, 
  getWriteContract, 
  getCurrentAccount, 
  isOnSepolia, 
  switchToSepolia,
  USER_ROLES,
  CONTRACT_ADDRESS 
} from '../lib/blockchain';
import { uploadUserProfile, getUserProfile } from '../lib/ipfs';

export default function BlockchainAuth({ formData, onSuccess, isLoginMode = false }) {
  const [currentAccount, setCurrentAccount] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isCorrectNetwork, setIsCorrectNetwork] = useState(false);
  const [userRole, setUserRole] = useState(0);
  const [userName, setUserName] = useState('');
  const [userProfile, setUserProfile] = useState(null);
  const [userIpfsHash, setUserIpfsHash] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const router = useRouter();

  // Initialize and check wallet state
  useEffect(() => {
    checkInitialState();
    
    // Listen for account/network changes
    if (typeof window !== 'undefined' && window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
      
      return () => {
        if (window.ethereum && window.ethereum.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
          window.ethereum.removeListener('chainChanged', handleChainChanged);
        }
      };
    }
  }, []);

  const checkInitialState = async () => {
    try {
      const account = await getCurrentAccount();
      const correctNetwork = await isOnSepolia();
      
      setCurrentAccount(account || '');
      setIsConnected(!!account);
      setIsCorrectNetwork(correctNetwork);
      
      if (account && correctNetwork) {
        await checkUserOnBlockchain(account);
      }
    } catch (error) {
      console.error('Error checking initial state:', error);
    }
  };

  const handleAccountsChanged = async (accounts) => {
    const newAccount = accounts[0] || '';
    console.log('Account changed to:', newAccount);
    
    // Reset user state
    setCurrentAccount(newAccount);
    setIsConnected(!!newAccount);
    setUserRole(0);
    setUserName('');
    setUserProfile(null);
    setUserIpfsHash('');
    
    if (newAccount && isCorrectNetwork) {
      await checkUserOnBlockchain(newAccount);
    }
  };

  const handleChainChanged = async (chainId) => {
    console.log('Network changed to:', chainId);
    const correctNetwork = chainId === '0xaa36a7';
    setIsCorrectNetwork(correctNetwork);
    
    if (currentAccount && correctNetwork) {
      await checkUserOnBlockchain(currentAccount);
    } else if (!correctNetwork) {
      // Reset user state if wrong network
      setUserRole(0);
      setUserName('');
      setUserProfile(null);
      setUserIpfsHash('');
    }
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      return;
    }

    setIsConnecting(true);
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      const account = accounts[0];
      setCurrentAccount(account);
      setIsConnected(true);
      
      console.log('Connected to account:', account);
      
      // Check/switch network
      const correctNetwork = await isOnSepolia();
      if (!correctNetwork) {
        console.log('Switching to Sepolia...');
        await switchToSepolia();
        setIsCorrectNetwork(true);
      } else {
        setIsCorrectNetwork(true);
      }

      // Check user registration on blockchain
      await checkUserOnBlockchain(account);

    } catch (error) {
      console.error('Connection failed:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const checkUserOnBlockchain = async (address) => {
    setIsLoading(true);
    setLoadingMessage('Processing transaction...');
    
    try {
      // Use proper checksum address instead of toLowerCase
      const checksumAddress = ethers.getAddress(address);
      console.log('Checking BlueCarbonRegistry for address:', checksumAddress);
      console.log('Is login mode?', isLoginMode);
      
      const contract = await getReadContract();
      
      // Read user role from smart contract with proper address
      const role = await contract.getUserRole(checksumAddress);
      const roleNumber = Number(role);
      
      console.log('Role from BlueCarbonRegistry:', roleNumber);
      setUserRole(roleNumber);

      if (roleNumber > 0) {
        // Get user name from smart contract
        const name = await contract.getUserName(checksumAddress);
        console.log('Name from BlueCarbonRegistry:', name);
        setUserName(name);
        
        // Get IPFS profile hash from smart contract
        try {
          const ipfsHash = await contract.getUserProfileHash(checksumAddress);
          console.log('IPFS hash from BlueCarbonRegistry:', ipfsHash);
          setUserIpfsHash(ipfsHash);
          
          if (ipfsHash && ipfsHash.length > 0) {
            // Fetch full profile from IPFS
            const fullProfile = await getUserProfile(ipfsHash);
            console.log('Full profile from IPFS:', fullProfile);
            setUserProfile(fullProfile);
          } else {
            setUserProfile(null);
          }
        } catch (ipfsError) {
          console.log('IPFS profile not available:', ipfsError.message);
          setUserProfile(null);
          setUserIpfsHash('');
        }
        
        // Only auto-redirect in LOGIN mode, not registration mode
        if (isLoginMode) {
          console.log('Login mode: Auto-redirecting to dashboard');
          setTimeout(() => {
            routeToDashboard(roleNumber, name, checksumAddress);
          }, 1000);
        } else {
          console.log('Registration mode: User already registered, showing options');
        }
      } else {
        setUserName('');
        setUserProfile(null);
        setUserIpfsHash('');
        
        // If in login mode and not registered, redirect to register
        if (isLoginMode) {
          setTimeout(() => {
            router.push('/register');
          }, 1000);
        }
      }

    } catch (error) {
      console.error('Error reading from BlueCarbonRegistry:', error);
      setUserRole(0);
      setUserName('');
      setUserProfile(null);
      setUserIpfsHash('');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

const registerOnBlockchain = async () => {
  if (!formData?.organizationName) {
    console.error('Missing organization name');
    return;
  }

  // Enhanced duplicate registration check
  if (userRole > 0) {
    console.log('User already registered, skipping registration');
    return;
  }

  // First connect wallet if not already connected
  if (!isConnected) {
    try {
      await connectWallet();
      if (!isConnected) return;
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      return;
    }
  }

  setIsLoading(true);
  setLoadingMessage('Uploading profile to IPFS...');

  try {
    // Step 1: Upload profile to IPFS
    console.log('Step 1: Uploading profile to IPFS...');
    
    const ipfsResult = await uploadUserProfile(formData);
    console.log('Profile uploaded to IPFS:', ipfsResult.ipfsHash);
    
    setLoadingMessage('Preparing blockchain transaction...');

    // Step 2: Register on BlueCarbonRegistry contract with IPFS hash
    console.log('Step 2: Registering on BlueCarbonRegistry...');
    
    // Role mapping for contract
    const roleMapping = {
      'ngo': 1,           // NGO → Role 1
      'community': 2,     // Community → Role 2
      'panchayat': 3,     // Panchayat → Role 3
      'verifier': 4       // Verifier → Role 4
    };
    
    // Dashboard routing uses same roles
    const dashboardRoleMapping = {
      'ngo': 1,           // NGO → Proponent Dashboard
      'community': 2,     // Community → Proponent Dashboard  
      'panchayat': 3,     // Panchayat → Proponent Dashboard
      'verifier': 4       // Verifier → Verifier Dashboard
    };
    
    const contractRole = roleMapping[formData.organizationType] || 1;
    const dashboardRole = dashboardRoleMapping[formData.organizationType] || 1;
    
    console.log('Registration details:', {
      walletAddress: currentAccount,
      organizationType: formData.organizationType,
      contractRole: contractRole,
      dashboardRole: dashboardRole,
      organizationName: formData.organizationName,
      ipfsHash: ipfsResult.ipfsHash
    });

    // Get contract with signer
    const contract = await getWriteContract();
    
    // Estimate gas first
    console.log('Estimating gas...');
    let gasEstimate;
    try {
      gasEstimate = await contract.registerUser.estimateGas(
        contractRole,
        formData.organizationName,
        ipfsResult.ipfsHash
      );
      console.log('Gas estimate:', gasEstimate.toString());
    } catch (estimateError) {
      console.error('Gas estimation failed:', estimateError);
      // If estimation fails, the transaction will likely fail too
      throw new Error('Transaction will likely fail: ' + (estimateError.reason || estimateError.message));
    }

    setLoadingMessage('Please confirm transaction in MetaMask...');
    
    // Call contract function with proper gas limit
    console.log('Calling registerUser with params:', {
      role: contractRole,
      name: formData.organizationName,
      ipfsHash: ipfsResult.ipfsHash
    });
    
    const tx = await contract.registerUser(
      contractRole,
      formData.organizationName,
      ipfsResult.ipfsHash,
      {
        gasLimit: Math.floor(Number(gasEstimate) * 1.2) // 20% buffer
      }
    );
    
    setLoadingMessage('Transaction submitted. Waiting for confirmation...');
    console.log('Transaction hash:', tx.hash);
    
    // Wait for transaction to be mined
    const receipt = await tx.wait();
    console.log('Transaction confirmed!');
    console.log('Block number:', receipt.blockNumber);
    console.log('Gas used:', receipt.gasUsed.toString());

    setLoadingMessage('Registration successful!');

    // Update local state with dashboard role for correct routing
    setUserRole(dashboardRole);
    setUserName(formData.organizationName);
    setUserProfile(ipfsResult.profile);
    setUserIpfsHash(ipfsResult.ipfsHash);

    if (onSuccess) {
      onSuccess();
    }

    // Route to correct dashboard based on dashboard role
    setTimeout(() => {
      routeToDashboard(dashboardRole, formData.organizationName, currentAccount);
    }, 1500);

  } catch (error) {
    console.error('Registration failed:', error);
    
    setLoadingMessage('');
    
    // Better error handling with user-friendly messages
    if (error.code === 4001 || error.code === 'ACTION_REJECTED') {
      alert('Transaction rejected. Please try again and approve the transaction in MetaMask.');
    } else if (error.message.includes('Already registered')) {
      alert('This wallet is already registered. Please use a different wallet or login instead.');
    } else if (error.message.includes('Invalid role')) {
      alert('Invalid organization type selected. Please go back and select a valid type.');
    } else if (error.message.includes('Name required')) {
      alert('Organization name is required. Please go back and enter a name.');
    } else if (error.reason) {
      alert('Registration failed: ' + error.reason);
    } else if (error.message.includes('insufficient funds')) {
      alert('Insufficient funds for gas. Please add some Sepolia ETH to your wallet.');
    } else {
      alert('Registration failed. Please check console for details and try again.');
      console.error('Full error:', error);
    }
    
    throw error; // Re-throw so calling code knows it failed
    
  } finally {
    setIsLoading(false);
    setLoadingMessage('');
  }
};

  // Correct dashboard routing logic
  const routeToDashboard = (role, name, address) => {
    console.log('Routing to dashboard with data:', { 
      role, 
      roleName: USER_ROLES[role], 
      name, 
      address 
    });
    
    // Dashboard routing based on actual role numbers
    const dashboardRoutes = {
      1: '/dashboard/proponent',  // NGO → Proponent Dashboard
      2: '/dashboard/proponent',  // Community → Proponent Dashboard
      3: '/dashboard/proponent',  // Panchayat → Proponent Dashboard
      4: '/dashboard/verifier',   // Verifier → Verifier Dashboard
      5: '/dashboard/admin'       // NCCR Admin → Admin Dashboard
    };

    const targetRoute = dashboardRoutes[role];
    
    console.log('Role mapping:', {
      roleNumber: role,
      roleName: USER_ROLES[role],
      expectedRoute: targetRoute
    });
    
    if (targetRoute) {
      // Create comprehensive session data
      const sessionData = {
        address: address,
        role: role,
        roleName: USER_ROLES[role],
        organizationName: name,
        ipfsHash: userIpfsHash,
        loginTime: new Date().toISOString(),
        contractAddress: CONTRACT_ADDRESS,
        contractName: 'BlueCarbonRegistry',
        isBlockchainAuth: true,
        dashboardRoute: targetRoute,
        profile: userProfile || null
      };
      
      localStorage.setItem('carbonseva_session', JSON.stringify(sessionData));
      
      console.log('Session created:', sessionData);
      console.log('Redirecting to:', targetRoute);
      
      // Navigate to correct dashboard
      window.location.href = targetRoute;
    } else {
      console.error('Invalid user role for dashboard routing:', role);
    }
  };

  const disconnectWallet = () => {
    setCurrentAccount('');
    setIsConnected(false);
    setUserRole(0);
    setUserName('');
    setUserProfile(null);
    setUserIpfsHash('');
    setIsCorrectNetwork(false);
    localStorage.removeItem('carbonseva_session');
    
    console.log('Wallet disconnected from BlueCarbonRegistry');
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h3 className="font-semibold text-gray-900 mb-2">Processing Registration</h3>
        <p className="text-gray-600 mb-2">{loadingMessage}</p>
      </div>
    );
  }

  // Not connected state
  if (!isConnected) {
    return (
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 font-semibold transition-colors text-lg"
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
          
          <p className="text-sm text-gray-600">
            Connect your MetaMask wallet to {isLoginMode ? 'access your account' : 'complete registration'}
          </p>
        </div>
      </div>
    );
  }

  // Connected state - CLEAN PROFESSIONAL VERSION
  return (
    <div className="space-y-6">
      {!isCorrectNetwork && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-800 text-sm font-medium">Please switch to Sepolia testnet</p>
          <button 
            onClick={switchToSepolia}
            className="mt-2 bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700"
          >
            Switch Network
          </button>
        </div>
      )}

      {isCorrectNetwork && (
        <>
          {/* Action Buttons */}
          {isLoginMode ? (
            // Login Mode - Auto-redirect behavior
            userRole > 0 ? (
              <div className="text-center space-y-4">
                <p className="text-green-600 font-medium">Redirecting to your dashboard...</p>
                <button
                  onClick={() => routeToDashboard(userRole, userName, currentAccount)}
                  className="w-full bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 font-medium transition-colors"
                >
                  Access Dashboard Now
                </button>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <p className="text-gray-600">This wallet is not registered on CarbonSeva.</p>
                <button
                  onClick={() => router.push('/register')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Register Organization
                </button>
              </div>
            )
          ) : (
            // Registration Mode - Clean professional version
            userRole > 0 ? (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Wallet Already Registered</h3>
                <div className="text-sm text-gray-700 bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <p className="font-medium mb-2">This wallet is already registered with:</p>
                  <p><strong>Organization:</strong> {userName}</p>
                  <p><strong>Role:</strong> {USER_ROLES[userRole]}</p>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => routeToDashboard(userRole, userName, currentAccount)}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-medium py-3 rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-colors"
                  >
                    Continue Login
                  </button>
                  <p className="text-xs text-gray-600">
                    To register a new organization, please use a different MetaMask account.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-gray-600">Connect your MetaMask wallet to complete registration</p>
                </div>
                
                <button
                  onClick={registerOnBlockchain}
                  disabled={!formData?.organizationName || !isCorrectNetwork}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 transition-colors text-lg"
                >
                  {isLoading ? 'Processing...' : 'Connect Wallet'}
                </button>
                
                <div className="text-center">
                  <button
                    onClick={disconnectWallet}
                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              </div>
            )
          )}
        </>
      )}
    </div>
  );
}
