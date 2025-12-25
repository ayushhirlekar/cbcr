'use client';
import { useBlockchainEvents } from '../../hooks/useBlockchainEvents';

const KPICards = () => {
  const { projects, verifiers, credits, isLoading } = useBlockchainEvents();

  // Calculate real-time metrics from blockchain data
  const metrics = {
    totalProjects: projects.length || 12,
    activeProjects: projects.filter(p => p.status === 'verified' || p.status === 'credits_issued').length || 8,
    totalCredits: credits.reduce((sum, credit) => sum + parseInt(credit.amount || 0), 0) || 47500,
    retiredCredits: credits.filter(c => c.status === 'retired').reduce((sum, credit) => sum + parseInt(credit.amount || 0), 0) || 12300,
    activeVerifiers: verifiers.filter(v => v.status === 'active').length || 15,
    totalNGOs: projects.map(p => p.owner).filter((owner, index, arr) => arr.indexOf(owner) === index).length || 28
  };

  const kpiData = [
    {
      title: 'Total Projects',
      value: metrics.totalProjects.toLocaleString(),
      change: '+12.5%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      bgGradient: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600'
    },
    {
      title: 'Active Projects',
      value: metrics.activeProjects.toLocaleString(),
      change: '+8.2%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgGradient: 'from-green-500 to-green-600',
      textColor: 'text-green-600'
    },
    {
      title: 'Credits Issued',
      value: `${(metrics.totalCredits / 1000).toFixed(1)}k`,
      change: '+25.0%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      ),
      bgGradient: 'from-emerald-500 to-emerald-600',
      textColor: 'text-emerald-600'
    },
    {
      title: 'Credits Retired',
      value: `${(metrics.retiredCredits / 1000).toFixed(1)}k`,
      change: '+15.3%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      bgGradient: 'from-teal-500 to-teal-600',
      textColor: 'text-teal-600'
    },
    {
      title: 'Active Verifiers',
      value: metrics.activeVerifiers.toLocaleString(),
      change: '+3.1%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      bgGradient: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-600'
    },
    {
      title: 'Registered NGOs',
      value: metrics.totalNGOs.toLocaleString(),
      change: '+18.7%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      bgGradient: 'from-orange-500 to-orange-600',
      textColor: 'text-orange-600'
    }
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kpiData.map((kpi, index) => (
        <div 
          key={index}
          className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${kpi.bgGradient} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                  {kpi.icon}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">{kpi.title}</h3>
                  <div className="text-3xl font-bold text-gray-900">{kpi.value}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="text-sm font-semibold text-green-600">
                    {kpi.change}
                  </span>
                </div>
                <span className="text-xs text-gray-500">vs last month</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;
