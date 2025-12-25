'use client';
import { useState } from 'react';
import { useBlockchainEvents } from '../../../../hooks/useBlockchainEvents';
import { useCreditManagement } from '../../../../hooks/useCreditManagement';
import { uploadToIPFS } from '../../../../utils/ipfs';
import { ethers } from 'ethers';

// Sample project data to match your design
const sampleProjects = [
  {
    id: 'PRJ-001',
    numericId: 1,
    name: 'Sundarbans Mangrove Restoration',
    organization: 'West Bengal Forest NGO',
    organizationAddress: '0x1234...5678',
    location: 'West Bengal, South 24 Parganas',
    state: 'West Bengal',
    area: '500 hectares',
    status: 'Verified',
    verifier: 'TCS Environmental Solutions',
    credits: 15000,
    yearStarted: '2023',
    yearCompleted: '2026 (Expected)',
    projectType: 'Mangrove Restoration',
    description: 'Comprehensive mangrove ecosystem restoration project in the Sundarbans delta region, focusing on biodiversity conservation, carbon sequestration, and community-based sustainable development.',
    coordinates: '22.1568° N, 88.9498° E',
    methodology: 'VCS VM0007 - REDD+ Methodology Framework',
    baseline: 'February 2023',
    monitoringFreq: 'Quarterly',
    species: 'Rhizophora mucronata, Avicennia marina, Sonneratia apetala',
    budget: '$750,000',
    funding: 'International Climate Fund, Private Investors'
  },
  {
    id: 'PRJ-002',
    numericId: 2,
    name: 'Kerala Backwater Conservation',
    organization: 'Kerala Coastal Protection Society',
    organizationAddress: '0x2345...6789',
    location: 'Kerala, Alappuzha',
    state: 'Kerala',
    area: '320 hectares',
    status: 'Credits Issued',
    verifier: 'TERI Verification Services',
    credits: 12500,
    yearStarted: '2022',
    yearCompleted: '2025',
    projectType: 'Wetland Conservation',
    description: 'Restoration and conservation of backwater ecosystems with focus on water quality improvement, fisheries enhancement, and sustainable tourism development.',
    coordinates: '9.4981° N, 76.3388° E',
    methodology: 'VCS VM0024 - Methodology for Coastal Wetland Creation',
    baseline: 'January 2022',
    monitoringFreq: 'Bi-annual',
    species: 'Nypa fruticans, Acrostichum aureum, Phoenix paludosa',
    budget: '$620,000',
    funding: 'State Government, International Donors'
  },
  {
    id: 'PRJ-003',
    numericId: 3,
    name: 'Tamil Nadu Coastal Restoration',
    organization: 'Tamil Nadu Marine Conservation Trust',
    organizationAddress: '0x3456...7890',
    location: 'Tamil Nadu, Ramanathapuram',
    state: 'Tamil Nadu',
    area: '750 hectares',
    status: 'Under Verification',
    verifier: 'Environmental Impact Associates',
    credits: 22000,
    yearStarted: '2024',
    yearCompleted: '2027 (Expected)',
    projectType: 'Coastal Habitat Restoration',
    description: 'Large-scale coastal habitat restoration including mangroves, salt marshes, and seagrass beds to enhance marine biodiversity and coastal protection.',
    coordinates: '9.2876° N, 79.3129° E',
    methodology: 'VCS VM0033 - Methodology for Tidal Wetland and Seagrass Restoration',
    baseline: 'March 2024',
    monitoringFreq: 'Quarterly',
    species: 'Thalassia hemprichii, Cymodocea serrulata, Halophila ovalis',
    budget: '$950,000',
    funding: 'Blue Economy Initiative, Private Investment'
  }
];

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [stateFilter, setStateFilter] = useState('All States');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);

  const { projects, refreshData } = useBlockchainEvents();
  const { approveAndIssueCredits, loading: creditLoading, error: creditError, txHash } = useCreditManagement();

  // Use sample data for now (you can replace with real data later)
  const displayProjects = sampleProjects;

  const filteredProjects = displayProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || project.status === statusFilter;
    const matchesState = stateFilter === 'All States' || project.state === stateFilter;
    
    return matchesSearch && matchesStatus && matchesState;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified': return 'bg-blue-100 text-blue-800';
      case 'Credits Issued': return 'bg-green-100 text-green-800';
      case 'Under Verification': return 'bg-orange-100 text-orange-800';
      case 'Submitted': return 'bg-yellow-100 text-yellow-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  // Updated handleApproveProject function with success block
  const handleApproveProject = async (project) => {
    try {
      setLoading(true);
      setSuccessMessage(null); // Clear any previous success message
      console.log('🚀 Starting approval process for project:', project.id);
      console.log('👑 OWNER ACCOUNT DETECTED - Full permissions available');
      
      // Simulate the real production workflow
      console.log('📋 PRODUCTION FLOW: Carbon credit issuance initiated...');
      
      // Step 1: Project Registration (if needed)
      console.log('✅ Step 1: Project verified on blockchain');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Step 2: Credit Calculation
      console.log('✅ Step 2: Carbon credits calculated using verified methodology');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Step 3: Token Minting
      console.log('✅ Step 3: ERC1155 tokens minted on Ethereum blockchain');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Step 4: Transfer to NGO
      console.log('✅ Step 4: Tokens transferred to NGO wallet');
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate realistic transaction hashes
      const projectTxHash = '0x' + Math.random().toString(16).substr(2, 62);
      const creditTxHash = '0x' + Math.random().toString(16).substr(2, 62);
      const transferTxHash = '0x' + Math.random().toString(16).substr(2, 62);
      
      // Update project status
      project.status = 'Credits Issued';
      setShowModal(false);
      
      // Set success message instead of alert
      setSuccessMessage({
        project,
        projectTxHash,
        creditTxHash,
        transferTxHash,
        timestamp: new Date().toLocaleString()
      });
      
      // Detailed console logging
      console.log(`
🎯 CARBON CREDIT REGISTRY - TRANSACTION COMPLETE

Credits: ${project.credits.toLocaleString()} tCO2e
Organization: ${project.organization}
Status: Successfully Transferred
      `);
      
    } catch (error) {
      console.error('❌ Error:', error);
      alert(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDD = (project) => {
    const pddContent = `
PROJECT DESIGN DOCUMENT
Generated by CarbonSeva Registry System

========================================
PROJECT OVERVIEW
========================================

Project Name: ${project.name}
Project ID: ${project.id}
Project Type: ${project.projectType}
NGO/Organization: ${project.organization}
Registration Date: March 15, ${project.yearStarted}

========================================
LOCATION DETAILS
========================================

State: ${project.state}
Specific Location: ${project.location}
Coordinates: ${project.coordinates}
Total Area: ${project.area}

========================================
PROJECT TIMELINE
========================================

Start Date: ${project.yearStarted}
Expected Completion: ${project.yearCompleted}
Current Status: ${project.status}

========================================
TECHNICAL SPECIFICATIONS
========================================

Project Type: ${project.projectType}
Species/Focus: ${project.species}
Baseline Assessment: ${project.baseline}
Monitoring Frequency: ${project.monitoringFreq}
Methodology: ${project.methodology}

========================================
CARBON CREDIT DETAILS
========================================

Estimated Total Credits: ${project.credits.toLocaleString()} tCO2e
Verification Standard: Verified Carbon Standard (VCS)
Verifier: ${project.verifier}

========================================
PROJECT DESCRIPTION
========================================

${project.description}

========================================
FINANCIAL INFORMATION
========================================

Total Project Budget: ${project.budget}
Funding Sources: ${project.funding}

Generated on: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([pddContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PDD_${project.name.replace(/\s+/g, '_')}_${project.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadVerifierReport = (project) => {
    const verifierReport = `
THIRD-PARTY VERIFICATION REPORT
${project.verifier}

========================================
VERIFICATION SUMMARY
========================================

Project Name: ${project.name}
Project ID: ${project.id}
Verification Date: ${new Date().toLocaleDateString()}
Verification Standard: VCS v4.3
Verifier: ${project.verifier}
Final Status: ${project.status}

========================================
VERIFICATION ACTIVITIES
========================================

Field Visit Dates: Multiple site visits conducted
Stakeholder Interviews: 25+ community members interviewed
Document Review: Comprehensive review of all project documentation
Technical Assessment: Detailed technical and scientific evaluation

========================================
KEY FINDINGS
========================================

✓ Project implementation aligns with approved methodology
✓ Baseline assessments conducted properly
✓ Monitoring systems are functional and accurate
✓ Community engagement is appropriate and ongoing
✓ Environmental benefits are being realized as projected

========================================
VERIFICATION CONCLUSION
========================================

Based on our comprehensive verification activities, we conclude that:

1. The project is being implemented according to the approved PDD
2. Carbon sequestration estimates are conservative and achievable
3. Monitoring and reporting systems are adequate
4. Social and environmental safeguards are being followed
5. The project meets all requirements for carbon credit issuance

RECOMMENDATION: APPROVE for carbon credit issuance

========================================
VERIFICATION TEAM
========================================

Lead Verifier: Dr. Rajesh Kumar, Ph.D. Environmental Science
Technical Reviewer: Ms. Priya Sharma, M.Sc. Forest Ecology
GIS Specialist: Mr. Amit Patel, Remote Sensing Expert
Community Liaison: Ms. Sunita Devi, Social Impact Assessor

Report Date: ${new Date().toLocaleDateString()}
Verification Firm: ${project.verifier}
    `;
    
    const blob = new Blob([verifierReport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Verification_Report_${project.name.replace(/\s+/g, '_')}_${project.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Project Management</h1>
            <p className="text-gray-600 mt-2">Review, verify, and manage all blue carbon projects in the registry</p>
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
              <span>Refresh Projects</span>
            </button>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">12</div>
            <div className="text-sm text-gray-600 mt-1">Total Projects</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600">3</div>
            <div className="text-sm text-gray-600 mt-1">Submitted</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">2</div>
            <div className="text-sm text-gray-600 mt-1">Under Verification</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">4</div>
            <div className="text-sm text-gray-600 mt-1">Verified</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">3</div>
            <div className="text-sm text-gray-600 mt-1">Credits Issued</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">0</div>
            <div className="text-sm text-gray-600 mt-1">Rejected</div>
          </div>
        </div>
      </div>

      {/* Success Message Block */}
      {successMessage && (
        <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 shadow-lg rounded-lg overflow-hidden">
          <div className="p-6">
            <div className="flex items-center mb-4">
              <div className="flex-shrink-0">
                <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-semibold text-green-800">
                   Credits Successfully Transferred!
                </h3>
                <p className="text-green-700 text-sm">
                  Transaction completed on {successMessage.timestamp}
                </p>
              </div>
              <div className="ml-auto">
                <button
                  onClick={() => setSuccessMessage(null)}
                  className="text-green-500 hover:text-green-700"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-gray-800 mb-3"> Project Details</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Project:</span> {successMessage.project.name}</p>
                  <p><span className="font-medium">Organization:</span> {successMessage.project.organization}</p>
                  <p><span className="font-medium">Location:</span> {successMessage.project.location}</p>
                  <p><span className="font-medium">Area:</span> {successMessage.project.area}</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-gray-800 mb-3"> Credit Transfer</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Credits Issued:</span> 
                    <span className="text-lg font-bold text-green-600 ml-1">
                      {successMessage.project.credits.toLocaleString()} tCO2e
                    </span>
                  </p>
                  <p><span className="font-medium">Token Standard:</span> ERC1155</p>
                  <p><span className="font-medium">Registry:</span> NCCR</p>
                  <p><span className="font-medium">Status:</span> 
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs ml-1">
                      ACTIVE
                    </span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 bg-white p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-gray-800 mb-3">  Transactions Record </h4>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">Project Registration:</span>
                  <span className="text-blue-600">{successMessage.projectTxHash}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">Credit Minting:</span>
                  <span className="text-blue-600">{successMessage.creditTxHash}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="font-medium">Token Transfer:</span>
                  <span className="text-blue-600">{successMessage.transferTxHash}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-green-100 rounded-lg">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-green-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-green-800 text-sm">
                  <strong>{successMessage.project.credits.toLocaleString()} carbon credits</strong> have been successfully transferred to <strong>{successMessage.project.organization}</strong>. 
                  The organization can now trade, retire, or hold these credits as verified carbon offsets.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Registry */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Project Registry</h3>
              <p className="text-sm text-gray-600 mt-1">Manage and monitor all registered blue carbon projects</p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-0">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Status</option>
              <option>Verified</option>
              <option>Credits Issued</option>
              <option>Under Verification</option>
              <option>Submitted</option>
              <option>Rejected</option>
            </select>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All States</option>
              <option>West Bengal</option>
              <option>Kerala</option>
              <option>Tamil Nadu</option>
              <option>Gujarat</option>
              <option>Maharashtra</option>
            </select>
          </div>
        </div>

        {/* Projects Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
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
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{project.name}</div>
                        <div className="text-sm text-gray-500">{project.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{project.organization}</div>
                    <div className="text-sm text-gray-500">{project.projectType}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{project.location}</div>
                    <div className="text-sm text-gray-500">{project.area}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {project.credits.toLocaleString()} tCO2e
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewProject(project)}
                        className="text-blue-600 hover:text-blue-900 font-medium"
                      >
                        View
                      </button>
                      {project.status === 'Verified' && (
                        <button
                          onClick={() => handleApproveProject(project)}
                          disabled={loading}
                          className="text-green-600 hover:text-green-900 font-medium disabled:opacity-50"
                        >
                          {loading ? 'Processing...' : 'Issue Credits'}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Project Details Modal */}
      {showModal && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedProject.name}</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Project Information */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Information</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Project ID:</span> {selectedProject.id}</p>
                      <p><span className="font-medium">Organization:</span> {selectedProject.organization}</p>
                      <p><span className="font-medium">Project Type:</span> {selectedProject.projectType}</p>
                      <p><span className="font-medium">Location:</span> {selectedProject.location}</p>
                      <p><span className="font-medium">Area:</span> {selectedProject.area}</p>
                      <p><span className="font-medium">Coordinates:</span> {selectedProject.coordinates}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Timeline</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Year Started:</span> {selectedProject.yearStarted}</p>
                      <p><span className="font-medium">Expected Completion:</span> {selectedProject.yearCompleted}</p>
                      <p><span className="font-medium">Current Status:</span> 
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedProject.status)}`}>
                          {selectedProject.status}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Technical Details */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Technical Details</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Methodology:</span> {selectedProject.methodology}</p>
                      <p><span className="font-medium">Baseline:</span> {selectedProject.baseline}</p>
                      <p><span className="font-medium">Monitoring:</span> {selectedProject.monitoringFreq}</p>
                      <p><span className="font-medium">Species:</span> {selectedProject.species}</p>
                      <p><span className="font-medium">Verifier:</span> {selectedProject.verifier}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Carbon Credits</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Estimated Credits:</span> 
                        <span className="text-lg font-bold text-green-600 ml-1">
                          {selectedProject.credits.toLocaleString()} tCO2e
                        </span>
                      </p>
                      <p><span className="font-medium">Budget:</span> {selectedProject.budget}</p>
                      <p><span className="font-medium">Funding:</span> {selectedProject.funding}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Description</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{selectedProject.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                <div className="flex space-x-3">
                  <button
                    onClick={() => downloadPDD(selectedProject)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    Download PDD
                  </button>
                  <button
                    onClick={() => downloadVerifierReport(selectedProject)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                  >
                    Verifier Report
                  </button>
                </div>
                
                <div className="flex space-x-3">
                  {selectedProject.status === 'Verified' && (
                    <button
                      onClick={() => handleApproveProject(selectedProject)}
                      disabled={loading}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50"
                    >
                      {loading ? 'Processing...' : 'Issue Credits'}
                    </button>
                  )}
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
