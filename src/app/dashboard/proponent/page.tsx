'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useNGOData } from '../../../hooks/useNGOData';
import Link from 'next/link';

export default function NGODashboard() {
  const { userSession, projects, stats, isLoading, refreshData } = useNGOData();
  const router = useRouter();

  // Show loading screen while checking session
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#eaebed' }}>
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: '#006989' }}></div>
          <p className="text-gray-600">Loading NGO Dashboard...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if no session (only after loading is complete)
  if (!userSession) {
    router.push('/login');
    return null;
  }

  const kpiCards = [
    {
      title: 'Projects Submitted',
      value: stats.projectsSubmitted,
      icon: '🌱',
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600',
      change: '+2 this month'
    },
    {
      title: 'Projects Verified',
      value: stats.projectsVerified,
      icon: '✅',
      color: 'from-green-500 to-green-600',
      textColor: 'text-green-600',
      change: '+1 this month'
    },
    {
      title: 'Pending Approvals',
      value: stats.pendingApprovals,
      icon: '⏳',
      color: 'from-orange-500 to-orange-600',
      textColor: 'text-orange-600',
      change: 'No change'
    },
    {
      title: 'Credits Earned',
      value: `${stats.creditsEarned.toLocaleString()}`,
      icon: '💰',
      color: 'from-emerald-500 to-emerald-600',
      textColor: 'text-emerald-600',
      change: '+15k this month'
    }
  ];

  const recentActivity = [
    { type: 'Project Submitted', message: 'New project "Sundarbans Conservation" submitted', time: '2 hours ago', status: 'info' },
    { type: 'Verification Complete', message: 'Project "Kerala Backwaters" verified by TERI', time: '1 day ago', status: 'success' },
    { type: 'Credits Issued', message: '15,000 credits issued for completed project', time: '3 days ago', status: 'success' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
              Welcome back, {userSession?.organizationName}
            </h1>
            <p className="text-gray-600 mt-2">Monitor your blue carbon projects and earnings</p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Link 
              href="/dashboard/proponent/projects/new"
              className="w-full sm:w-auto px-6 py-3 rounded-lg hover:shadow-md transition-all duration-200 flex items-center justify-center space-x-2 font-medium text-white"
              style={{ backgroundColor: '#006989' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Start New Project</span>
            </Link>
            <button 
              onClick={refreshData}
              className="w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2 font-medium text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards - Mobile Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {kpiCards.map((card, index) => (
          <div 
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 mb-1">{card.title}</h3>
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900">{card.value}</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{card.change}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid - Mobile Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Recent Projects</h3>
              <Link 
                href="/dashboard/proponent/projects"
                className="text-sm font-medium hover:underline"
                style={{ color: '#006989' }}
              >
                View All
              </Link>
            </div>
          </div>
          <div className="p-6">
            {projects.length > 0 ? (
              <div className="space-y-4">
                {projects.slice(0, 3).map((project) => (
                  <div key={project.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                         style={{ backgroundColor: '#006989' }}>
                      {project.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{project.name}</h4>
                      <p className="text-sm text-gray-500">{project.state} • {project.area} hectares</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          project.status === 'verified' 
                            ? 'bg-green-100 text-green-800'
                            : project.status === 'submitted'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {project.status.replace('_', ' ')}
                        </span>
                        <span className="text-xs text-gray-400">{project.submissionDate}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{project.estimatedCredits || 0}</p>
                      <p className="text-xs text-gray-500">Credits</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#eaebed' }}>
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-500 font-medium">No projects yet</p>
                <p className="text-gray-400 text-sm mt-1">Get started by submitting your first blue carbon project</p>
                <Link 
                  href="/dashboard/proponent/projects/new"
                  className="mt-4 inline-flex items-center px-4 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90 transition-colors"
                  style={{ backgroundColor: '#006989' }}
                >
                  Start New Project
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' 
                      ? 'bg-green-500'
                      : activity.status === 'info'
                      ? 'bg-blue-500'
                      : 'bg-yellow-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.type}</p>
                    <p className="text-sm text-gray-600 mt-1">{activity.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
