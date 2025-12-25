'use client';
import { useState, useMemo } from 'react';
import { useBlockchainEvents } from '../../hooks/useBlockchainEvents';

const ProjectsTable = () => {
  const { projects, isLoading } = useBlockchainEvents();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stateFilter, setStateFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Demo projects with more detailed information
  const demoProjects = [
    {
      id: 'PRJ-001',
      name: 'Sundarbans Mangrove Restoration',
      owner: '0x1234...5678',
      ownerName: 'West Bengal Forest NGO',
      state: 'West Bengal',
      district: 'South 24 Parganas',
      area: '500 hectares',
      status: 'verified',
      verifier: '0xabc...def',
      verifierName: 'TCS Environmental Solutions',
      estimatedCredits: 15000,
      submissionDate: '2024-11-15',
      verificationDate: '2024-12-20',
      documents: ['PDD.pdf', 'Field_Data.csv', 'Satellite_Images.zip']
    },
    {
      id: 'PRJ-002',
      name: 'Kerala Backwater Conservation',
      owner: '0x2345...6789',
      ownerName: 'Kerala Coastal Protection Society',
      state: 'Kerala',
      district: 'Alappuzha',
      area: '320 hectares',
      status: 'credits_issued',
      verifier: '0xbcd...efg',
      verifierName: 'TERI Verification Services',
      estimatedCredits: 12500,
      submissionDate: '2024-10-08',
      verificationDate: '2024-11-30',
      issuanceDate: '2024-12-15',
      documents: ['PDD.pdf', 'Verification_Report.pdf', 'Credit_Certificate.pdf']
    },
    {
      id: 'PRJ-003',
      name: 'Tamil Nadu Coastal Restoration',
      owner: '0x3456...789a',
      ownerName: 'Tamil Nadu Marine Conservation Trust',
      state: 'Tamil Nadu',
      district: 'Ramanathapuram',
      area: '750 hectares',
      status: 'under_verification',
      verifier: '0xcde...fgh',
      verifierName: 'Environmental Impact Solutions',
      estimatedCredits: 22000,
      submissionDate: '2024-12-01',
      documents: ['PDD.pdf', 'Baseline_Study.pdf', 'Community_Consent.pdf']
    },
    {
      id: 'PRJ-004',
      name: 'Gujarat Mangrove Development',
      owner: '0x4567...89ab',
      ownerName: 'Gujarat Environmental Foundation',
      state: 'Gujarat',
      district: 'Kutch',
      area: '400 hectares',
      status: 'submitted',
      estimatedCredits: 18500,
      submissionDate: '2024-12-10',
      documents: ['PDD.pdf', 'Site_Survey.pdf']
    },
    {
      id: 'PRJ-005',
      name: 'Odisha Coastal Protection',
      owner: '0x5678...9abc',
      ownerName: 'Odisha Blue Carbon Initiative',
      state: 'Odisha',
      district: 'Puri',
      area: '600 hectares',
      status: 'verified',
      verifier: '0xdef...ghi',
      verifierName: 'Green Certification Agency',
      estimatedCredits: 19500,
      submissionDate: '2024-11-20',
      verificationDate: '2024-12-25',
      documents: ['PDD.pdf', 'Field_Data.csv', 'Verification_Report.pdf']
    }
  ];

  // Combine real blockchain projects with demo data
  const allProjects = useMemo(() => {
    if (projects.length > 0) {
      return projects.map(p => ({
        ...p,
        name: `Project ${p.id}`,
        ownerName: `Organization ${p.id}`,
        state: 'Demo State',
        estimatedCredits: 10000
      }));
    }
    return demoProjects;
  }, [projects]);

  // Filter projects based on search and filters
  const filteredProjects = useMemo(() => {
    return allProjects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.state.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      const matchesState = stateFilter === 'all' || project.state === stateFilter;
      
      return matchesSearch && matchesStatus && matchesState;
    });
  }, [allProjects, searchTerm, statusFilter, stateFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Status configurations
  const statusConfig = {
    'submitted': { 
      color: 'bg-yellow-100 text-yellow-800', 
      icon: '📋', 
      label: 'Submitted' 
    },
    'under_verification': { 
      color: 'bg-orange-100 text-orange-800', 
      icon: '🔍', 
      label: 'Under Verification' 
    },
    'verified': { 
      color: 'bg-blue-100 text-blue-800', 
      icon: '✅', 
      label: 'Verified' 
    },
    'credits_issued': { 
      color: 'bg-green-100 text-green-800', 
      icon: '🏷️', 
      label: 'Credits Issued' 
    },
    'rejected': { 
      color: 'bg-red-100 text-red-800', 
      icon: '❌', 
      label: 'Rejected' 
    }
  };

  const handleStatusUpdate = (projectId, newStatus) => {
    console.log(`Updating project ${projectId} to status: ${newStatus}`);
    // TODO: Implement blockchain transaction to update project status
  };

  const handleViewProject = (projectId) => {
    console.log(`Viewing project details: ${projectId}`);
    // TODO: Navigate to project details page
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      {/* Header with Search and Filters */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Project Registry</h3>
            <p className="text-sm text-gray-600">Manage and monitor all registered blue carbon projects</p>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="relative">
              <svg className="absolute left-3 top-3 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search projects..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Status Filter */}
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="submitted">Submitted</option>
              <option value="under_verification">Under Verification</option>
              <option value="verified">Verified</option>
              <option value="credits_issued">Credits Issued</option>
              <option value="rejected">Rejected</option>
            </select>
            
            {/* State Filter */}
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
            >
              <option value="all">All States</option>
              <option value="West Bengal">West Bengal</option>
              <option value="Kerala">Kerala</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Gujarat">Gujarat</option>
              <option value="Odisha">Odisha</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Organization</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedProjects.map((project) => (
              <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{project.name}</div>
                    <div className="text-sm text-gray-500">ID: {project.id}</div>
                    <div className="text-sm text-gray-500">{project.area}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{project.ownerName}</div>
                    <div className="text-sm text-gray-500 font-mono">{project.owner}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{project.state}</div>
                    <div className="text-sm text-gray-500">{project.district}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusConfig[project.status]?.color || 'bg-gray-100 text-gray-800'}`}>
                    {statusConfig[project.status]?.label || project.status}
                  </span>
                  {project.verifierName && (
                    <div className="text-xs text-gray-500 mt-1">
                      Verifier: {project.verifierName}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">
                    {project.estimatedCredits?.toLocaleString()} tCO2e
                  </div>
                  <div className="text-sm text-gray-500">Estimated</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewProject(project.id)}
                      className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(project.id, 'verified')}
                      className="text-green-600 hover:text-green-900 text-sm font-medium"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(project.id, 'rejected')}
                      className="text-red-600 hover:text-red-900 text-sm font-medium"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-3 border-t border-gray-200 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredProjects.length)} of {filteredProjects.length} projects
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="px-3 py-1 text-sm bg-blue-600 text-white rounded">
            {currentPage}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsTable;
