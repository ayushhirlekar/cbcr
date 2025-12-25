'use client';

export default function ProjectMap({ projects }) {
  return (
    <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
      <div className="text-center">
        <svg className="w-12 h-12 mx-auto mb-3 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-700">Project Locations</h3>
        <p className="text-sm text-gray-500 mt-1">{projects.length} projects with coordinates</p>
        {projects.length > 0 && (
          <div className="mt-3 space-y-1 max-h-32 overflow-y-auto">
            {projects.slice(0, 3).map((project, index) => (
              <div key={index} className="text-xs text-gray-600">
                📍 {project.title} - {project.location}
              </div>
            ))}
            {projects.length > 3 && (
              <div className="text-xs text-gray-500">+{projects.length - 3} more projects</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
