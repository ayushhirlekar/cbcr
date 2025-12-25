'use client';
import dynamic from 'next/dynamic';
import KPICards from '../../../components/admin/KPICards';
import ProjectStatusLegend from '../../../components/admin/ProjectStatusLegend';
import { useBlockchainEvents } from '../../../hooks/useBlockchainEvents';

const IndiaProjectMap = dynamic(() => import('../../../components/admin/IndiaProjectMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full bg-gray-100 rounded-lg flex items-center justify-center" style={{ height: '500px' }}>
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-2" style={{ borderColor: '#006989' }}></div>
        <p className="text-gray-600">Loading map...</p>
      </div>
    </div>
  )
});

export default function AdminDashboard() {
  const { events, projects, refreshData, isLoading } = useBlockchainEvents();

  // Get recent activities from events
  const recentActivities = events
    .slice(-10)
    .reverse()
    .map(event => ({
      id: event.transactionHash || Math.random().toString(),
      type: event.name,
      description: getEventDescription(event),
      timestamp: new Date(event.timestamp || Date.now()).toLocaleTimeString(),
      status: getEventStatus(event.name)
    }));

  function getEventDescription(event) {
    switch (event.name) {
      case 'UserReg':
        return `New ${event.args.role === 4 ? 'verifier' : 'organization'} registered: ${event.args.name}`;
      case 'ProjectReg':
        return `New project registered: ID ${event.args.id}`;
      case 'CreditsIssued':
        return `${event.args.amount} credits issued for project ${event.args.projectId}`;
      default:
        return `${event.name} event occurred`;
    }
  }

  function getEventStatus(eventName) {
    switch (eventName) {
      case 'UserReg': return 'registration';
      case 'ProjectReg': return 'project';
      case 'CreditsIssued': return 'credits';
      default: return 'other';
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'registration': return 'bg-blue-100 text-blue-800';
      case 'project': return 'bg-green-100 text-green-800';
      case 'credits': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Professional Header */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Administrative Dashboard</h1>
            <p className="text-gray-600 mt-2">Monitor and manage the National Blue Carbon Registry ecosystem</p>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={refreshData}
              className="px-6 py-3 rounded-lg hover:shadow-md transition-all duration-200 flex items-center space-x-2 font-medium"
              style={{ backgroundColor: '#006989', color: 'white' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh Data</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Live Statistics</h2>
        <KPICards />
      </div>

      {/* Map Section - Full Width */}
      <div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">Live Project Map</h3>
            <p className="text-sm text-gray-600 mt-1">Real-time project locations across India with status indicators</p>
          </div>
          <div className="p-6">
            <IndiaProjectMap />
          </div>
        </div>
      </div>

      {/* Activity Feed and Legend Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity Feed */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <p className="text-sm text-gray-600">Latest blockchain transactions</p>
          </div>
          <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : recentActivities.length > 0 ? (
              recentActivities.map(activity => (
                <div key={activity.id} className="border-l-4 pl-4 py-2" style={{ borderColor: '#006989' }}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(activity.status)}`}>
                          {activity.status}
                        </span>
                        <span className="text-xs text-gray-500">{activity.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto mb-4 text-gray-400">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-500 font-medium">No recent activities</p>
                <p className="text-xs text-gray-400 mt-1">New activities will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Project Status Legend */}
        <div>
          <ProjectStatusLegend />
        </div>
      </div>
    </div>
  );
}
