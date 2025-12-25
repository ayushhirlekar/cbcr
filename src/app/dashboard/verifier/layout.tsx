'use client';
import { useRouter, usePathname } from 'next/navigation';

export default function VerifierLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (path) => {
    if (path === '/dashboard/verifier') {
      return pathname === '/dashboard/verifier';
    }
    return pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* SINGLE Unified Navbar - Matching NGO Dashboard */}
      <nav className="bg-teal-600 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Brand - Exact NGO Dashboard Style */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-teal-600 rounded-full"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-lg font-bold">CarbonSeva</span>
                <span className="text-teal-200 text-xs">Verifier Dashboard</span>
              </div>
            </div>

            {/* Navigation Links - NGO Dashboard Style */}
            <div className="hidden md:flex items-center space-x-2">
              <button
                onClick={() => router.push('/dashboard/verifier')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/dashboard/verifier') && pathname === '/dashboard/verifier'
                    ? 'bg-teal-700 text-white'
                    : 'text-teal-100 hover:text-white hover:bg-teal-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h2m0-4h6m4 0V7a2 2 0 00-2-2H9v14z" />
                </svg>
                <span>Projects to Verify</span>
              </button>
              
              <button
                onClick={() => router.push('/dashboard/verifier/verified')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/dashboard/verifier/verified')
                    ? 'bg-teal-700 text-white'
                    : 'text-teal-100 hover:text-white hover:bg-teal-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <span>Verifiers</span>
              </button>

              <button
                onClick={() => router.push('/dashboard/verifier/account')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/dashboard/verifier/account')
                    ? 'bg-teal-700 text-white'
                    : 'text-teal-100 hover:text-white hover:bg-teal-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Account</span>
              </button>

              <button
                onClick={() => router.push('/dashboard/verifier/transactions')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/dashboard/verifier/transactions')
                    ? 'bg-teal-700 text-white'
                    : 'text-teal-100 hover:text-white hover:bg-teal-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                <span>Transactions</span>
              </button>

              <button
                onClick={() => router.push('/dashboard/verifier/profile')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/dashboard/verifier/profile')
                    ? 'bg-teal-700 text-white'
                    : 'text-teal-100 hover:text-white hover:bg-teal-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>Support</span>
              </button>
            </div>

            {/* Right Side - User Profile */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-teal-100">
                <div className="w-8 h-8 bg-teal-700 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium">V</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">verifier</span>
                  <span className="text-xs text-teal-200">Verifier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
}
