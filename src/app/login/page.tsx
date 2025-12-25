'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  getReadContract, 
  getCurrentAccount, 
  isOnSepolia, 
  switchToSepolia,
  USER_ROLES
} from '../../lib/blockchain';

export default function LoginPage() {
  const [loginMethod, setLoginMethod] = useState<'email' | 'wallet'>('email');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      console.log('Email login:', formData);
      await new Promise(resolve => setTimeout(resolve, 2000));
      router.push('/dashboard/proponent');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWalletConnect = async () => {
    setIsLoading(true);
    try {
      if (!window.ethereum) {
        alert('MetaMask not installed! Please install MetaMask extension to continue.');
        return;
      }

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      const account = accounts[0];
      console.log('✅ Connected to account:', account);
      
      const correctNetwork = await isOnSepolia();
      if (!correctNetwork) {
        console.log('⚠️ Wrong network, switching...');
        await switchToSepolia();
      }

      // ✅ ADD NULL CHECK HERE
      const contract = await getReadContract();
      
      if (!contract) {
        console.error('❌ Contract is null');
        const useDemoMode = confirm(
          'Unable to connect to the blockchain smart contract.\n\n' +
          'This could be because:\n' +
          '• The contract is not deployed on Sepolia\n' +
          '• Network connection issues\n' +
          '• MetaMask configuration issues\n\n' +
          'Would you like to:\n' +
          '✅ Click OK to continue in DEMO MODE\n' +
          '❌ Click Cancel to try again'
        );
        
        if (useDemoMode) {
          // Set up demo session
          const sessionData = {
            address: account,
            role: 1,
            roleName: 'NGO',
            organizationName: 'Demo Organization',
            loginTime: new Date().toISOString(),
            isBlockchainAuth: false,
            isDemoMode: true,
            dashboardRoute: '/dashboard/proponent'
          };
          
          localStorage.setItem('carbonseva_session', JSON.stringify(sessionData));
          window.location.href = '/dashboard/proponent';
        }
        return;
      }

      // Contract is valid, proceed with normal flow
      console.log('✅ Contract connected successfully');
      
      const role = await contract.getUserRole(account);
      const roleNumber = Number(role);
      
      if (roleNumber > 0) {
        const name = await contract.getUserName(account);
        
        const dashboardRoutes: {[key: number]: string} = {
          1: '/dashboard/proponent',
          2: '/dashboard/proponent',
          3: '/dashboard/proponent',
          4: '/dashboard/verifier',
          5: '/dashboard/admin'
        };

        const targetRoute = dashboardRoutes[roleNumber];
        
        if (targetRoute) {
          const sessionData = {
            address: account,
            role: roleNumber,
            roleName: USER_ROLES[roleNumber],
            organizationName: name,
            loginTime: new Date().toISOString(),
            isBlockchainAuth: true,
            isDemoMode: false,
            dashboardRoute: targetRoute
          };
          
          localStorage.setItem('carbonseva_session', JSON.stringify(sessionData));
          window.location.href = targetRoute;
        } else {
          alert('Invalid user role. Please contact support.');
        }
      } else {
        alert('This wallet is not registered. Please register your organization first.');
        router.push('/register');
      }
    } catch (error: any) {
      console.error('❌ Wallet connection failed:', error);
      
      if (error.code === 4001) {
        console.log('User rejected the connection');
      } else {
        alert('Failed to connect wallet. Error: ' + error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/coastal-ecosystem.jpg)' }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Navbar - Matching Landing Page Style */}
      <div className="relative z-10">
        <nav className="bg-white/10 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between h-20">
              {/* Logo Section - Matching Landing Page */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12">
                  <img
                    src="/images/carbonseva-logo.jpg"
                    alt="CarbonSeva Logo"
                    className="w-full h-full rounded-full object-cover border-2 border-white/50 shadow-lg"
                  />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white">
                    CarbonSeva
                  </h1>
                  <p className="text-xs text-white/80">
                    National Blue Carbon Registry
                  </p>
                </div>
              </div>

              {/* Navigation Links - Matching Landing Page Style */}
              <div className="flex items-center space-x-8">
                <Link 
                  href="/"
                  className="font-medium text-white/90 hover:text-emerald-300 transition-colors hover:scale-105 transform flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Home</span>
                </Link>
                
                <Link 
                  href="/register"
                  className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium rounded-full hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transform"
                >
                  Don't have an account?
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content - Smaller Centered Modal */}
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-6">
          <div className="w-full max-w-sm">
            {/* Login Form Card */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-white/20 overflow-hidden">
              {/* Logo Section */}
              <div className="text-center py-6 px-6 bg-gradient-to-br from-blue-50 to-teal-50">
                <div className="w-12 h-12 mx-auto mb-3">
                  <img
                    src="/images/carbonseva-logo.jpg"
                    alt="CarbonSeva Logo"
                    className="w-full h-full rounded-full object-cover border-3 border-white shadow-lg"
                  />
                </div>
                <h1 className="text-xl font-bold text-gray-900 mb-1">Welcome Back</h1>
                <p className="text-gray-600 text-xs">Access your climate-positive journey with CarbonSeva</p>
              </div>

              {/* Form Section */}
              <div className="p-6">
                {/* Login Method Toggle */}
                <div className="flex bg-gray-100 rounded-lg p-1 mb-5">
                  <button
                    onClick={() => setLoginMethod('email')}
                    className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-all ${
                      loginMethod === 'email'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Email/Password
                  </button>
                  <button
                    onClick={() => setLoginMethod('wallet')}
                    className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-all ${
                      loginMethod === 'wallet'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Connect Wallet
                  </button>
                </div>

                {/* Email/Password Login */}
                {loginMethod === 'email' && (
                  <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                          </svg>
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                          placeholder="Email"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                        <input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                          placeholder="Password"
                          required
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <button
                        type="button"
                        className="text-emerald-600 hover:text-emerald-700 font-medium text-xs"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-2.5 text-sm rounded-lg hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 transition-colors"
                    >
                      {isLoading ? 'Logging in...' : 'Login'}
                    </button>
                  </form>
                )}

                {/* Wallet Connect */}
                {loginMethod === 'wallet' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className="text-gray-700 text-sm font-medium mb-4">Connect through wallet</p>
                    </div>

                    <button
                      onClick={handleWalletConnect}
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-3 text-sm rounded-lg hover:from-emerald-600 hover:to-teal-700 disabled:opacity-50 transition-colors flex items-center justify-center space-x-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Connecting...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                          </svg>
                          <span>Connect</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
