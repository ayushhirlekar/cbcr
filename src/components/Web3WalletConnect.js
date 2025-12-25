'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Web3WalletConnect({ formData, onSuccess, isLoginMode = false }) {
  const [account, setAccount] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [userRole, setUserRole] = useState(0);
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Helper function to normalize addresses (always lowercase)
  const normalizeAddress = (address) => {
    return address ? address.toLowerCase() : '';
  };

  // Helper function to find user by address (case-insensitive)
  const findUserByAddress = (targetAddress) => {
    const normalizedTarget = normalizeAddress(targetAddress);
    const storedUsers = JSON.parse(localStorage.getItem('carbonseva_users') || '{}');
    
    console.log('🔍 Looking for address:', normalizedTarget);
    console.log('📂 Stored addresses:', Object.keys(storedUsers));
    
    // Try exact match first
    if (storedUsers[normalizedTarget]) {
      console.log('✅ Found exact match');
      return storedUsers[normalizedTarget];
    }
    
    // Try case-insensitive search
    for (const [storedAddress, userData] of Object.entries(storedUsers)) {
      if (normalizeAddress(storedAddress) === normalizedTarget) {
        console.log('✅ Found case-insensitive match:', storedAddress);
        return userData;
      }
    }
    
    console.log('❌ No match found');
    return null;
  };

  // Helper function to check if on Sepolia network (multiple formats)
  const isSepoliaNetwork = (chainId) => {
    console.log('🔍 Checking network - Chain ID received:', chainId);
    const sepolia = chainId === '0xaa36a7' ||     // Hex format
                   chainId === 'aa36a7' ||       // Hex without 0x
                   chainId === '11155111' ||     // Decimal string
                   parseInt(chainId, 16) === 11155111; // Convert and compare
    console.log('🔍 Is Sepolia?', sepolia);
    return sepolia;
  };

  const checkRegistrationAndRoute = (address) => {
    console.log('🔍 === CHECKING REGISTRATION ===');
    console.log('🔍 Checking registration for:', address);
    
    const userData = findUserByAddress(address);
    console.log('👤 User data found:', userData);
    
    if (!userData || userData.role === 0) {
      console.log('❌ User not registered');
      
      // Show detailed debug info
      const storedUsers = JSON.parse(localStorage.getItem('carbonseva_users') || '{}');
      console.log('🐛 Debug info:');
      console.log('  - Looking for:', address);
      console.log('  - Available addresses:', Object.keys(storedUsers));
      console.log('  - User data:', userData);
      
      alert(`❌ Account not registered\n\nYour address: ${address}\n\nAvailable registrations: ${Object.keys(storedUsers).length}\n\nPlease register first.`);
      router.push('/register');
    } else {
      console.log('✅ === USER FOUND - ROUTING TO DASHBOARD ===');
      console.log('✅ User registered, routing to dashboard');
      console.log('👤 User details:', userData);
      
      // Create session
      const sessionData = {
        address: address,
        role: userData.role,
        name: userData.name,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem('carbonseva_session', JSON.stringify(sessionData));
      console.log('💾 Session created:', sessionData);
      
      // Route to dashboard
      const routes = {
        1: '/dashboard/proponent',
        2: '/dashboard/proponent', 
        3: '/dashboard/proponent',
        4: '/dashboard/verifier',
        5: '/dashboard/admin'
      };
      
      const dashboardRoute = routes[userData.role];
      console.log('🎯 Routing to:', dashboardRoute);
      
      const roleNames = ['', 'NGO', 'Community Organization', 'Panchayat', 'Verifier', 'NCCR Admin'];
      alert(`✅ Welcome back ${userData.name}!\n\nRole: ${roleNames[userData.role]}\nRedirecting to dashboard...`);
      
      // Navigate to dashboard
      console.log('🚀 Redirecting to:', dashboardRoute);
      window.location.href = dashboardRoute;
    }
  };

  const connectWallet = async () => {
    setIsConnecting(true);
    try {
      if (typeof window.ethereum !== 'undefined') {
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        });
        
        const connectedAddress = normalizeAddress(accounts[0]);
        setAccount(connectedAddress);
        setIsConnected(true);
        console.log('✅ Wallet connected:', connectedAddress);
        console.log('🔧 Is login mode?', isLoginMode);
        
        // Check network - FIXED VERSION
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        console.log('🔍 Network check - Chain ID:', chainId);
        
        if (!isSepoliaNetwork(chainId)) {
          alert('⚠️ Please switch to Sepolia testnet in MetaMask\n\nExpected: Sepolia (Chain ID 11155111)\nCurrent: ' + chainId);
          setIsConnecting(false);
          return;
        }

        console.log('✅ Network check passed - On Sepolia');

        // If login mode, check registration immediately
        if (isLoginMode) {
          console.log('🚀 Login mode detected - checking registration NOW...');
          checkRegistrationAndRoute(connectedAddress);
        } else {
          console.log('📝 Registration mode - waiting for user action');
        }
        
      } else {
        alert('Please install MetaMask');
      }
    } catch (error) {
      console.error('Connection failed:', error);
      alert('Connection failed');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleRegister = async () => {
    if (!formData || !formData.organizationName) {
      alert('❌ No form data provided');
      console.error('❌ Form data missing:', formData);
      return;
    }

    console.log('📝 Starting registration with data:', formData);
    setIsLoading(true);
    
    try {
      // Simulate blockchain delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Map organization type to role
      const roleMapping = {
        'ngo': 1,
        'community': 2, 
        'panchayat': 3,
        'verifier': 4
      };
      
      const assignedRole = roleMapping[formData.organizationType] || 1;
      
      // Create user data
      const userData = {
        role: assignedRole,
        name: formData.organizationName,
        organizationType: formData.organizationType,
        contactPerson: formData.contactPerson,
        email: formData.email,
        registrationDate: new Date().toISOString(),
        address: account
      };
      
      console.log('👤 Creating user data:', userData);
      
      // Get existing users
      let storedUsers = {};
      try {
        storedUsers = JSON.parse(localStorage.getItem('carbonseva_users') || '{}');
      } catch (e) {
        console.log('📂 Creating new user storage');
        storedUsers = {};
      }
      
      // Add new user with normalized address
      const normalizedAddress = normalizeAddress(account);
      storedUsers[normalizedAddress] = userData;
      
      // Save to localStorage
      localStorage.setItem('carbonseva_users', JSON.stringify(storedUsers));
      console.log('💾 User saved to localStorage with address:', normalizedAddress);
      console.log('📂 All users now:', storedUsers);
      
      // Verify it was saved
      const verification = findUserByAddress(account);
      
      if (verification && verification.name === formData.organizationName) {
        console.log('✅ Registration verified successfully');
        
        alert(`🎉 Registration Successful!\n\nOrganization: ${formData.organizationName}\nRole: ${['', 'NGO', 'Community', 'Panchayat', 'Verifier'][assignedRole]}\nAddress: ${normalizedAddress}\n\nClick OK to continue to dashboard.`);
        
        // Create session immediately
        const sessionData = {
          address: normalizedAddress,
          role: assignedRole,
          name: formData.organizationName,
          loginTime: new Date().toISOString()
        };
        localStorage.setItem('carbonseva_session', JSON.stringify(sessionData));
        
        if (onSuccess) {
          onSuccess();
        }
        
        // Auto-route to dashboard after success
        setTimeout(() => {
          const routes = {
            1: '/dashboard/proponent',
            2: '/dashboard/proponent', 
            3: '/dashboard/proponent',
            4: '/dashboard/verifier',
            5: '/dashboard/admin'
          };
          window.location.href = routes[assignedRole];
        }, 2000);
        
      } else {
        throw new Error('Failed to verify saved data');
      }
      
    } catch (error) {
      console.error('❌ Registration failed:', error);
      alert('❌ Registration failed: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setAccount('');
    setIsConnected(false);
    setUserRole(0);
    setUserName('');
    localStorage.removeItem('carbonseva_session');
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm text-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">
          {isLoginMode ? 'Checking registration...' : 'Processing registration...'}
        </p>
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <div className="text-center space-y-4">
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className="w-full bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium"
          >
            {isConnecting ? 'Connecting...' : '🦊 Connect MetaMask'}
          </button>
          <p className="text-sm text-gray-600">
            {isLoginMode ? 'Connect to login' : 'Connect to register'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <div className="text-center space-y-4">
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">
            ✅ Connected to Sepolia
          </h3>
          <p className="text-sm font-mono bg-gray-100 px-3 py-1 rounded text-gray-700">
            {account.slice(0, 8)}...{account.slice(-6)}
          </p>
        </div>

        {!isLoginMode && (
          <div className="space-y-4">
            <div className="text-left bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Registration Data:</h4>
              <div className="text-sm text-gray-700">
                <p><strong>Organization:</strong> {formData?.organizationName || 'Not provided'}</p>
                <p><strong>Type:</strong> {formData?.organizationType || 'Not provided'}</p>
                <p><strong>Contact:</strong> {formData?.contactPerson || 'Not provided'}</p>
              </div>
            </div>
            
            <button
              onClick={handleRegister}
              disabled={!formData?.organizationName}
              className="w-full bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 font-medium"
            >
              📝 Register (Temporary LocalStorage)
            </button>
          </div>
        )}

        <button
          onClick={disconnectWallet}
          className="w-full text-sm text-gray-500 hover:text-gray-700"
        >
          Disconnect
        </button>
      </div>
    </div>
  );
}
