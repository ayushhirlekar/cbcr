'use client';

const ProjectStatusLegend = () => {
  const statusConfig = {
    'submitted': { 
      color: '#ef4444', 
      name: 'Submitted Projects',
      description: 'New project submissions under review'
    },
    'under_verification': { 
      color: '#f97316', 
      name: 'Under Verification',
      description: 'Projects being verified by certified verifiers'
    },
    'verified': { 
      color: '#3b82f6', 
      name: 'Verified Projects',
      description: 'Successfully verified and ready for credit issuance'
    },
    'credits_issued': { 
      color: '#22c55e', 
      name: 'Credits Issued',
      description: 'Active projects with issued carbon credits'
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
        <svg className="w-5 h-5 mr-2" style={{ color: '#006989' }} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        </svg>
        Project Status Legend
      </h4>
      <div className="space-y-3">
        {Object.entries(statusConfig).map(([key, config]) => (
          <div key={key} className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-0.5">
              <svg width="18" height="22" viewBox="0 0 24 32" fill={config.color} xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" stroke="white" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{config.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{config.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Additional Info */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Click on any pin to view detailed project information
        </p>
      </div>
    </div>
  );
};

export default ProjectStatusLegend;
