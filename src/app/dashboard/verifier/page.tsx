'use client';
import { useState, useEffect } from 'react';

export default function VerifierDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    date: 'all', 
    region: 'all'
  });

  useEffect(() => {
    // Mock data
    setTimeout(() => {
      setProjects([
        {
          id: 'XYZ-123',
          title: 'Coastal Mangrove Restoration',
          ngo: 'Green Earth Foundation',
          submissionDate: '2024-09-15',
          location: 'Andaman Islands',
          status: 'submitted',
          type: 'Mangrove'
        },
        {
          id: 'XYZ-124',
          title: 'Seagrass Conservation Project',
          ngo: 'Marine Conservation Society',
          submissionDate: '2024-09-14',
          location: 'Gujarat Coast',
          status: 'under_review',
          type: 'Seagrass'
        },
        {
          id: 'XYZ-125',
          title: 'Salt Marsh Rehabilitation',
          ngo: 'Coastal Restoration NGO',
          submissionDate: '2024-09-13',
          location: 'Tamil Nadu',
          status: 'submitted',
          type: 'Salt Marsh'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleStartVerification = (project) => {
    setSelectedProject(project);
    setShowVerificationModal(true);
  };

  const handleViewPDD = (project) => {
    alert(`Opening PDD for ${project.title}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mr-3"></div>
        <span className="text-gray-600">Loading projects...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Projects to Verify ({projects.length})</h1>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Status:</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Status</option>
              <option value="submitted">Submitted</option>
              <option value="under_review">Under Review</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Date:</label>
            <select
              value={filters.date}
              onChange={(e) => setFilters({...filters, date: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Region:</label>
            <select
              value={filters.region}
              onChange={(e) => setFilters({...filters, region: e.target.value})}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="all">All Regions</option>
              <option value="andaman">Andaman Islands</option>
              <option value="gujarat">Gujarat</option>
              <option value="tamil_nadu">Tamil Nadu</option>
            </select>
          </div>
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Project ID: {project.id}</h3>
                <h4 className="text-base font-medium text-gray-800 mt-1">{project.title}</h4>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-medium">NGO:</span> {project.ngo}</p>
                <p><span className="font-medium">Submission Date:</span> {project.submissionDate}</p>
                <p><span className="font-medium">Location:</span> {project.location}</p>
                <p><span className="font-medium">Type:</span> {project.type}</p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === 'submitted' 
                    ? 'bg-blue-100 text-blue-800' 
                    : project.status === 'under_review'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {project.status === 'submitted' ? 'Submitted' : 
                   project.status === 'under_review' ? 'Under Review' : 'Completed'}
                </span>
              </div>

              <div className="flex space-x-2 pt-4 border-t">
                <button
                  onClick={() => handleViewPDD(project)}
                  className="flex-1 border-2 border-teal-600 text-teal-600 px-3 py-2 rounded-md text-sm font-medium hover:bg-teal-50 transition-colors"
                >
                  View PDD
                </button>
                <button
                  onClick={() => handleStartVerification(project)}
                  className="flex-1 bg-teal-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-teal-700 transition-colors"
                >
                  Start Verification
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Verification Modal */}
      {showVerificationModal && selectedProject && (
        <VerificationModal
          project={selectedProject}
          onClose={() => setShowVerificationModal(false)}
        />
      )}
    </div>
  );
}

// Verification Modal Component (same as before)
function VerificationModal({ project, onClose }) {
  const [verificationDecision, setVerificationDecision] = useState('approve');
  const [rejectionReason, setRejectionReason] = useState('');
  const [comments, setComments] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    
    setTimeout(() => {
      alert(`Project ${verificationDecision === 'approve' ? 'approved' : 'rejected'} successfully!`);
      setUploading(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            Verify Project: {project.title}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Project Details */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3">Project Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="font-medium">Project ID:</span> {project.id}</div>
              <div><span className="font-medium">NGO:</span> {project.ngo}</div>
              <div><span className="font-medium">Location:</span> {project.location}</div>
              <div><span className="font-medium">Type:</span> {project.type}</div>
              <div><span className="font-medium">Submitted:</span> {project.submissionDate}</div>
              <div><span className="font-medium">Status:</span> {project.status}</div>
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Verification Report
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm">
                Browse Files
              </button>
              <p className="text-sm text-gray-500 mt-2">Upload your verification report (PDF)</p>
            </div>
          </div>

          {/* Verification Decision */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Verification Decision
            </label>
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="verification"
                  value="approve"
                  checked={verificationDecision === 'approve'}
                  onChange={(e) => setVerificationDecision(e.target.value)}
                  className="text-teal-600 focus:ring-teal-500"
                />
                <span className="ml-2 text-gray-700">Approve Project</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="verification"
                  value="reject"
                  checked={verificationDecision === 'reject'}
                  onChange={(e) => setVerificationDecision(e.target.value)}
                  className="text-teal-600 focus:ring-teal-500"
                />
                <span className="ml-2 text-gray-700">Reject Project</span>
              </label>
            </div>

            {verificationDecision === 'reject' && (
              <div className="mt-3">
                <select
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select rejection reason</option>
                  <option value="incomplete-documentation">Incomplete Documentation</option>
                  <option value="methodology-issues">Methodology Issues</option>
                  <option value="baseline-concerns">Baseline Concerns</option>
                  <option value="additionality-not-demonstrated">Additionality Not Demonstrated</option>
                  <option value="other">Other</option>
                </select>
              </div>
            )}
          </div>

          {/* Comments */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comments
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Add your verification comments here..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Submitting...
                </div>
              ) : (
                'Submit Verification'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
