'use client';
import { useState, useEffect } from 'react';

export default function VerifierAccount() {
  const [accountData, setAccountData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock account data
    setTimeout(() => {
      setAccountData({
        totalBalance: 45000,
        monthlyEarnings: [5, 8, 12, 15, 18, 22, 28, 25, 30, 35, 40, 45],
        earnings: [
          { projectId: 'XYZ-120', projectName: 'Coastal Mangrove Restoration', ngo: 'Green Earth Foundation', verificationDate: '2024-09-15', tokens: 500 },
          { projectId: 'XYZ-119', projectName: 'Salt Marsh Rehabilitation', ngo: 'Coastal Restoration NGO', verificationDate: '2024-09-10', tokens: 750 },
          { projectId: 'XYZ-118', projectName: 'Mangrove Regeneration Initiative', ngo: 'Ocean Guardians', verificationDate: '2024-09-05', tokens: 600 },
          { projectId: 'XYZ-117', projectName: 'Blue Carbon Sequestration', ngo: 'Climate Action Network', verificationDate: '2024-09-01', tokens: 400 },
        ],
        transactionHistory: [
          { 
            id: 'TXN001', 
            type: 'Verification Reward', 
            projectId: 'XYZ-120', 
            amount: '+500', 
            date: '2024-09-15', 
            status: 'completed' 
          },
          { 
            id: 'TXN002', 
            type: 'Token Transfer', 
            recipient: '0x1234...abcd', 
            amount: '-200', 
            date: '2024-09-14', 
            status: 'completed' 
          },
          { 
            id: 'TXN003', 
            type: 'Verification Reward', 
            projectId: 'XYZ-119', 
            amount: '+750', 
            date: '2024-09-10', 
            status: 'completed' 
          },
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mr-3"></div>
        <span className="text-gray-600">Loading account data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header - NGO Dashboard Style */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, verifier</h1>
            <p className="text-gray-600 mt-1">Monitor your verification activities and earnings</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Start Verification</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards - NGO Dashboard Style */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h2m0-4h6m4 0V7a2 2 0 00-2-2H9v14z" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <h3 className="text-sm font-medium text-gray-500">Projects Verified</h3>
              </div>
              <div className="flex items-center mt-1">
                <p className="text-2xl font-bold text-gray-900">28</p>
                <span className="text-sm text-green-600 ml-2">+3 this month</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 011.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <h3 className="text-sm font-medium text-gray-500">Pending Reviews</h3>
              </div>
              <div className="flex items-center mt-1">
                <p className="text-2xl font-bold text-gray-900">5</p>
                <span className="text-sm text-gray-500 ml-2">No change</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <h3 className="text-sm font-medium text-gray-500">Avg Review Time</h3>
              </div>
              <div className="flex items-center mt-1">
                <p className="text-2xl font-bold text-gray-900">7</p>
                <span className="text-sm text-gray-500 ml-2">days</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <div className="ml-4">
              <div className="flex items-center">
                <h3 className="text-sm font-medium text-gray-500">Credits Earned</h3>
              </div>
              <div className="flex items-center mt-1">
                <p className="text-2xl font-bold text-gray-900">{accountData.totalBalance.toLocaleString()}</p>
                <span className="text-sm text-green-600 ml-2">+15k this month</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity and Projects Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Projects</h2>
              <button className="text-teal-600 hover:text-teal-800 text-sm font-medium">
                View All
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {accountData.earnings.slice(0, 3).map((project, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <span className="text-blue-600 font-medium text-sm">
                      {project.projectId.split('-')[1]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {project.projectName}
                    </h3>
                    <p className="text-sm text-gray-500">{project.ngo} • {project.projectArea || '500'} hectares</p>
                    <div className="flex items-center mt-1">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        verified
                      </span>
                      <span className="text-xs text-gray-400 ml-2">{project.verificationDate}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{project.tokens}</p>
                    <p className="text-xs text-gray-500">Credits</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Project Verified</p>
                  <p className="text-sm text-gray-500">New project "Sundarbans Conservation" verified</p>
                  <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Verification Complete</p>
                  <p className="text-sm text-gray-500">Project "Kerala Backwaters" verified by TERI</p>
                  <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-teal-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Credits Issued</p>
                  <p className="text-sm text-gray-500">15,000 credits issued for completed project</p>
                  <p className="text-xs text-gray-400 mt-1">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
