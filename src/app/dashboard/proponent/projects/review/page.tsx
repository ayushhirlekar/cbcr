'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { uploadUserProfile } from '../../../../../lib/ipfs';

export default function ReviewPDD() {
  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [pddContent, setPddContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Load form data on component mount
  useEffect(() => {
    const savedFormData = localStorage.getItem('pdd_form_data');
    if (savedFormData) {
      const data = JSON.parse(savedFormData);
      setFormData(data);
      generateOfficialPDDTemplate(data);
    } else {
      router.push('/dashboard/proponent/projects/new');
    }
  }, []);

  // Generate Official UNFCCC A6.4 PDD Template
  const generateOfficialPDDTemplate = (data) => {
    const currentDate = new Date();
    const template = `PROJECT DESIGN DOCUMENT (PDD) FORM
FOR ARTICLE 6.4 PROJECTS
(Version 01.0)

BASIC INFORMATION

Project title: ${data.projectTitle || '[PROJECT TITLE]'}

UNFCCC project reference number: [TO BE ASSIGNED]

Host Party: ${data.hostParty || 'India'}

Other participating Parties: ${data.otherParticipant || '[OTHER PARTICIPATING PARTIES]'}

Activity participant(s):
┌─────────────────────┬──────────────────────────┬────────────────────────┐
│ Type of Party       │ Name of activity         │ Party that is to       │
│                     │ participant(s)           │ provide authorization  │
├─────────────────────┼──────────────────────────┼────────────────────────┤
│ Host Party          │ ${data.hostPartyOrg || '[HOST PARTY ORG]'}      │ ${data.hostParty || 'India'}      │
│ Other participating │ ${data.otherParticipant || '[OTHER PARTICIPANT]'} │ ${data.hostParty || 'India'}      │
└─────────────────────┴──────────────────────────┴────────────────────────┘

PDD version number: ${data.pddVersion || '1.0'}

PDD completion date: ${currentDate.toLocaleDateString('en-GB')}

Applied methodologies and standardised baselines, and their versions:
${data.appliedMethodologies || '[APPLIED METHODOLOGIES]'}

Sectoral scope(s): ${data.sectoralScope || '[SECTORAL SCOPE]'}

Type of the project:
☐ Emission reductions activity
☑ Removals activity  
☐ Combined emission reductions and removals activity

Estimated annual emission reductions or net removals over the crediting period (tCO2e/year):
[TO BE CALCULATED DURING VERIFICATION]

═══════════════════════════════════════════════════════════════════════════════

SECTION A. PROJECT DESCRIPTION

A.1. Project purpose and general description

${data.projectDescription || '[Provide the purpose and a general description of the proposed project, including a summary of the location, technologies/measures, project boundary, baseline scenario, and estimates of GHG emission reductions/net removals]'}

This blue carbon project aims to restore and conserve coastal ecosystems in ${data.region || '[REGION]'}, ${data.hostParty || 'India'}, covering approximately ${data.projectArea || '[AREA]'} hectares of ${data.ecosystemType || '[ECOSYSTEM TYPE]'}. The project will implement sustainable management practices to enhance carbon sequestration while providing co-benefits for biodiversity conservation and community livelihoods.

A.2. Project location

Host Party: ${data.hostParty || 'India'}
Region(s)/State(s)/Province(s): ${data.region || '[REGION/STATE/PROVINCE]'}
Cities/towns/communities: ${data.cities || '[CITIES/TOWNS/COMMUNITIES]'}
Geographic coordinates: ${data.coordinates || '[LATITUDE, LONGITUDE]'}

A.3. Technology/measures

A.3.1. Technologies/measures implemented/deployed by the project

${data.projectTechnologies || '[Detailed description of restoration technologies, conservation measures, and sustainable management practices to be implemented]'}

The project will implement:
• Ecosystem restoration techniques appropriate for ${data.ecosystemType || '[ECOSYSTEM TYPE]'}
• Community-based monitoring systems
• Sustainable livelihood alternatives
• Climate-resilient infrastructure
• Advanced monitoring and verification systems

═══════════════════════════════════════════════════════════════════════════════

SECTION B. APPLICATION OF METHODOLOGIES AND STANDARDIZED BASELINES

B.1. References to methodologies and standardized baselines

Selected methodologies:
• ${data.appliedMethodologies || 'VM0033 - Methodology for Tidal Wetland and Seagrass Restoration'}
• Sectoral scope: ${data.sectoralScope || '14. AFOLU'}

B.2. Project boundary

The project boundary encompasses ${data.projectArea || '[AREA]'} hectares of coastal ecosystem located at ${data.coordinates || '[COORDINATES]'} in ${data.region || '[REGION]'}, ${data.hostParty || 'India'}.

B.3. Baseline scenario

Baseline Year: ${data.baselineYear || '[BASELINE YEAR]'}

${data.baselineScenario || '[Detailed description of the most likely scenario in the absence of the project activity, including current ecosystem status, degradation trends, and carbon stock changes]'}

B.4. Demonstration of additionality

${data.additionality || '[Demonstration that the project would not occur without carbon finance incentive, including investment analysis and barrier assessment]'}

The project faces significant financial barriers:
• High upfront restoration costs
• Long payback periods for ecosystem services
• Limited alternative revenue streams
• Need for sustained long-term management
• Carbon finance is essential for project viability

═══════════════════════════════════════════════════════════════════════════════

SECTION C. START DATE, CREDITING PERIOD TYPE AND DURATION

C.1. Project start date: ${data.projectStartDate || '[PROJECT START DATE]'}

C.2. Expected operational lifetime of the project: ${data.operationalLifetime || '30'} years

C.3. Project crediting period

C.3.1. Type of crediting period: ☑ ${data.creditingPeriodType || 'Fixed'}

C.3.2. Start date of the crediting period: ${data.projectStartDate || '[START DATE]'}

C.3.3. Duration of the crediting period: ${data.creditingPeriodDuration || '10'} years

═══════════════════════════════════════════════════════════════════════════════

SECTION D. ENVIRONMENTAL IMPACTS, SOCIAL IMPACTS AND SUSTAINABLE DEVELOPMENT IMPACTS

D.1. Environmental and social impacts assessment

${data.environmentalAssessment || '[Comprehensive assessment of environmental and social impacts including biodiversity effects, community impacts, and mitigation measures]'}

Positive environmental impacts:
• Enhanced biodiversity and ecosystem services
• Improved coastal protection and resilience
• Water quality improvements
• Carbon sequestration and climate mitigation

Positive social impacts:
• Employment opportunities for local communities
• Enhanced food security through sustainable resource use
• Capacity building and knowledge transfer
• Improved coastal protection for vulnerable communities

═══════════════════════════════════════════════════════════════════════════════

SECTION E. LOCAL STAKEHOLDER CONSULTATION

E.1. Stakeholder consultation summary

${data.stakeholderConsultation || '[Description of stakeholder consultation process including scope, participants, methods, and outcomes]'}

═══════════════════════════════════════════════════════════════════════════════

APPENDICES

Document Version: ${data.pddVersion || '1.0'}
Date of Preparation: ${currentDate.toLocaleDateString('en-GB')}
Prepared by: ${data.hostPartyOrg || '[ORGANIZATION]'}

This Project Design Document has been prepared in accordance with UNFCCC Article 6.4 mechanism requirements.`;

    setPddContent(template);
  };

  const handleContentChange = (e) => {
    setPddContent(e.target.value);
  };

  const downloadPDD = async () => {
    setIsDownloading(true);
    
    try {
      const blob = new Blob([pddContent], { 
        type: 'text/plain;charset=utf-8' 
      });
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${formData.projectTitle || 'BlueCarbonProject'}_PDD_A64_v${formData.pddVersion || '1.0'}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error downloading PDD:', error);
      alert('Error downloading PDD. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const proceedToVerifierSelection = () => {
    // Store the final PDD content
    localStorage.setItem('final_pdd_content', pddContent);
    // Navigate to verifier selection
    router.push('/dashboard/proponent/projects/verifier-selection');
  };

  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f8fafc' }}>
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: '#006989' }}></div>
          <p className="text-gray-600">Loading UNFCCC PDD Template...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Professional Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              {/* UNFCCC Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">UNFCCC Project Design Document</h1>
                  <p className="text-sm text-gray-500">Article 6.4 Mechanism • Form A6.4-AC-020</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{formData.projectTitle}</p>
                <p className="text-xs text-gray-500">Version {formData.pddVersion} • {new Date().toLocaleDateString()}</p>
              </div>
              
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 transition-colors flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span>{isEditing ? 'Preview' : 'Edit'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main PDD Document Editor */}
          <div className="lg:col-span-3">
            <div className="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden">
              
              {/* Document Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">UNFCCC Project Design Document</h2>
                      <p className="text-blue-100">Article 6.4 Mechanism Template</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-blue-100">Form A6.4-AC-020</p>
                    <p className="font-semibold">Version 01.0</p>
                  </div>
                </div>
              </div>

              {/* Document Content */}
              <div className="p-8">
                {isEditing ? (
                  <div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Edit PDD Content</label>
                      <p className="text-xs text-gray-500 mb-4">You can modify the auto-generated content below before finalizing your PDD document.</p>
                    </div>
                    <textarea
                      value={pddContent}
                      onChange={handleContentChange}
                      className="w-full h-96 p-6 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                      style={{ fontFamily: 'Monaco, Consolas, monospace', lineHeight: '1.6' }}
                    />
                  </div>
                ) : (
                  <div className="prose prose-sm max-w-none">
                    <div 
                      className="bg-white border border-gray-200 rounded-lg p-8 shadow-inner"
                      style={{ 
                        fontFamily: 'Times New Roman, serif',
                        lineHeight: '1.8',
                        fontSize: '14px',
                        minHeight: '800px',
                        backgroundImage: 'repeating-linear-gradient(transparent, transparent 24px, #f1f5f9 24px, #f1f5f9 25px)'
                      }}
                    >
                      <pre className="whitespace-pre-wrap font-serif text-sm text-gray-800">
                        {pddContent}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Panel */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Document Actions */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Actions</h3>
              
              <div className="space-y-4">
                <button
                  onClick={downloadPDD}
                  disabled={isDownloading}
                  className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2 font-medium"
                >
                  {isDownloading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Downloading...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>Download PDD</span>
                    </>
                  )}
                </button>

                <button
                  onClick={proceedToVerifierSelection}
                  className="w-full px-4 py-3 text-white rounded-lg hover:opacity-90 transition-colors flex items-center justify-center space-x-2 font-medium"
                  style={{ backgroundColor: '#006989' }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>Select Verifier</span>
                </button>
              </div>
            </div>

            {/* Document Info */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Information</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Template:</span>
                  <span className="font-medium">UNFCCC A6.4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Form:</span>
                  <span className="font-medium">AC-020</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Version:</span>
                  <span className="font-medium">{formData.pddVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">Draft</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Created:</span>
                  <span className="font-medium">{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200 p-6">
              <h3 className="text-lg font-semibold text-green-800 mb-4">Project Overview</h3>
              
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-green-600">Location:</span>
                  <p className="font-medium text-green-800">{formData.region}, {formData.hostParty}</p>
                </div>
                <div>
                  <span className="text-green-600">Area:</span>
                  <p className="font-medium text-green-800">{formData.projectArea} hectares</p>
                </div>
                <div>
                  <span className="text-green-600">Ecosystem:</span>
                  <p className="font-medium text-green-800">{formData.ecosystemType}</p>
                </div>
                <div>
                  <span className="text-green-600">Duration:</span>
                  <p className="font-medium text-green-800">{formData.creditingPeriodDuration} years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
