'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRealVerifiers } from '../../../../../hooks/useRealVerifiers';
import { useProjectSubmission } from '../../../../../hooks/useProjectSubmission';

export default function VerifierSelection() {
  const router = useRouter();
  const { verifiers, isLoading: loadingVerifiers, error: verifierError, refreshVerifiers } = useRealVerifiers();
  const { 
    isSubmitting, 
    submissionStatus, 
    transactionHash, 
    projectId,
    submitProjectToBlockchain,
    getSubmissionStatusText 
  } = useProjectSubmission();
  
  const [selectedVerifier, setSelectedVerifier] = useState('');
  const [projectData, setProjectData] = useState(null);

  // Debug logging for verifiers
  useEffect(() => {
    console.log('🔍 VERIFIER SELECTION - Current verifiers:', verifiers);
    console.log('🔍 VERIFIER SELECTION - Loading state:', loadingVerifiers);
    console.log('🔍 VERIFIER SELECTION - Error:', verifierError);
  }, [verifiers, loadingVerifiers, verifierError]);

  useEffect(() => {
    const formData = localStorage.getItem('pdd_form_data');
    const pddContent = localStorage.getItem('final_pdd_content');
    
    console.log('📋 PROJECT DATA - Form data exists:', !!formData);
    console.log('📋 PROJECT DATA - PDD content exists:', !!pddContent);
    
    if (formData && pddContent) {
      const parsedData = JSON.parse(formData);
      setProjectData({
        ...parsedData,
        finalPDD: pddContent
      });
      console.log('✅ PROJECT DATA - Loaded successfully:', parsedData.projectTitle);
    } else {
      console.log('❌ PROJECT DATA - Missing, redirecting to form');
      router.push('/dashboard/proponent/projects/new');
    }
  }, []);

  const submitToBlockchain = async () => {
    if (!selectedVerifier) {
      alert('Please select a verifier first.');
      return;
    }

    console.log('🚀 SUBMISSION - Starting with verifier:', selectedVerifier);
    console.log('🚀 SUBMISSION - Project data:', projectData?.projectTitle);

    try {
      const result = await submitProjectToBlockchain(projectData, selectedVerifier);
      
      if (result.success) {
        console.log('✅ SUBMISSION - Success:', result);
        
        // Store submission details (keeping existing session intact)
        const submissionData = {
          projectId: result.projectId,
          transactionHash: result.transactionHash,
          ipfsHash: result.ipfsHash,
          verifierAddress: selectedVerifier,
          submissionDate: new Date().toISOString()
        };
        
        localStorage.setItem('last_project_submission', JSON.stringify(submissionData));

        // Clear temporary PDD data only
        localStorage.removeItem('pdd_form_data');
        localStorage.removeItem('final_pdd_content');

        // Show success and redirect
        setTimeout(() => {
          router.push('/dashboard/proponent/projects');
        }, 3000);
      } else {
        console.error('❌ SUBMISSION - Failed:', result.error);
        alert(`Submission failed: ${result.error}`);
      }
    } catch (error) {
      console.error('❌ SUBMISSION - Error:', error);
      alert('An unexpected error occurred during submission.');
    }
  };

  const handleRefreshVerifiers = () => {
    console.log('🔄 MANUAL REFRESH - Refreshing verifiers');
    refreshVerifiers();
  };

  if (!projectData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: '#006989' }}></div>
          <p className="text-gray-600">Loading project data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => router.back()}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                disabled={isSubmitting}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Select Verifier</h1>
                <p className="text-sm text-gray-500">Choose an accredited verifier for your project</p>
              </div>
            </div>
            <button
              onClick={handleRefreshVerifiers}
              disabled={loadingVerifiers}
              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
            >
              {loadingVerifiers ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Verifier Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Available Verifiers</h2>
                    <p className="text-sm text-gray-500 mt-1">
                      {loadingVerifiers ? 'Loading verifiers...' : `${verifiers.length} verifiers available`}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${loadingVerifiers ? 'bg-yellow-500' : verifiers.length > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className="text-xs text-gray-500">
                      {loadingVerifiers ? 'Loading' : verifiers.length > 0 ? 'Live Data' : 'No Data'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                {/* Debug Info Panel */}

                {verifierError && (
                  <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 text-sm">Error loading verifiers: {verifierError}</p>
                    <button 
                      onClick={handleRefreshVerifiers}
                      className="mt-2 text-red-600 hover:text-red-800 text-sm underline"
                    >
                      Try Again
                    </button>
                  </div>
                )}

                {loadingVerifiers ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="animate-pulse border rounded-lg p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-5 h-5 bg-gray-200 rounded-full"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="h-3 bg-gray-200 rounded"></div>
                              <div className="h-3 bg-gray-200 rounded"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : verifiers.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {verifiers.map((verifier, index) => (
                      <div
                        key={index}
                        className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                          selectedVerifier === verifier.address
                            ? 'border-blue-500 bg-blue-50 shadow-md'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => !isSubmitting && setSelectedVerifier(verifier.address)}
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`w-5 h-5 rounded-full border-2 mt-1 flex-shrink-0 ${
                            selectedVerifier === verifier.address
                              ? 'border-blue-500 bg-blue-500'
                              : 'border-gray-300'
                          }`}>
                            {selectedVerifier === verifier.address && (
                              <div className="w-3 h-3 bg-white rounded-full m-auto mt-0.5"></div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-lg font-semibold text-gray-900">{verifier.name}</h3>
                              <div className="flex items-center space-x-2">
                                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                                  verifier.isReal 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-blue-100 text-blue-800'
                                }`}>
                                  {verifier.isReal ? '✓ Blockchain Verified' : '⚠ Demo Data'}
                                </span>
                              </div>
                            </div>
                            
                            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-500">Accreditation ID:</span>
                                <p className="font-medium text-gray-900">{verifier.accreditation}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Contact:</span>
                                <p className="font-medium text-gray-900">{verifier.email}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Wallet Address:</span>
                                <p className="font-mono text-xs text-gray-600">
                                  {verifier.address.slice(0, 10)}...{verifier.address.slice(-8)}
                                </p>
                              </div>
                              <div>
                                <span className="text-gray-500">Specialization:</span>
                                <p className="font-medium text-gray-900">{verifier.specialization}</p>
                              </div>
                            </div>
                            
                            {verifier.isReal && verifier.transactionHash && (
                              <div className="mt-2 pt-2 border-t border-gray-200">
                                <span className="text-xs text-gray-500">Registration Tx: </span>
                                <span className="text-xs font-mono text-blue-600">
                                  {verifier.transactionHash.slice(0, 10)}...
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Verifiers Available</h3>
                    <p className="text-gray-500 mb-4">No verifiers found on the blockchain.</p>
                    <button
                      onClick={handleRefreshVerifiers}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Refresh Verifiers
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Project Summary & Submit */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Project Summary */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Summary</h3>
              
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500">Project Title:</span>
                  <p className="font-medium text-gray-900 mt-1">{projectData.projectTitle}</p>
                </div>
                <div>
                  <span className="text-gray-500">Location:</span>
                  <p className="font-medium text-gray-900 mt-1">{projectData.region}, {projectData.hostParty}</p>
                </div>
                <div>
                  <span className="text-gray-500">Area:</span>
                  <p className="font-medium text-gray-900 mt-1">{projectData.projectArea} hectares</p>
                </div>
                <div>
                  <span className="text-gray-500">Ecosystem:</span>
                  <p className="font-medium text-gray-900 mt-1">{projectData.ecosystemType}</p>
                </div>
                <div>
                  <span className="text-gray-500">PDD Status:</span>
                  <p className="mt-1">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                      Ready for Verification
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Submission Status */}
            {isSubmitting && (
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Submission Progress</h3>
                
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-4 relative">
                      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mb-2">
                      {getSubmissionStatusText(submissionStatus)}
                    </p>
                    
                    {transactionHash && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <p className="text-xs text-blue-600 mb-1">Transaction Hash:</p>
                        <p className="font-mono text-xs text-blue-800 break-all">
                          {transactionHash}
                        </p>
                      </div>
                    )}
                    
                    {projectId && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg">
                        <p className="text-xs text-green-600 mb-1">Project ID:</p>
                        <p className="font-mono text-xs text-green-800 break-all">
                          {projectId}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Submit to Blockchain */}
            {!isSubmitting && (
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Submit for Verification</h3>
                
                <div className="space-y-4">
                  <div className="text-sm text-gray-600">
                    <p>Your project will be:</p>
                    <ul className="mt-2 space-y-1 list-disc list-inside">
                      <li>Uploaded to IPFS for permanent storage</li>
                      <li>Registered on the blockchain</li>
                      <li>Assigned to your selected verifier</li>
                      <li>Available for verification review</li>
                    </ul>
                  </div>
                  
                  <button
                    onClick={submitToBlockchain}
                    disabled={!selectedVerifier}
                    className="w-full px-4 py-3 text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2 font-medium"
                    style={{ backgroundColor: '#006989' }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Submit to Blockchain</span>
                  </button>
                  
                  {!selectedVerifier && (
                    <p className="text-xs text-gray-500 text-center">Please select a verifier above</p>
                  )}
                </div>
              </div>
            )}

            {/* Success State */}
            {submissionStatus === 'completed' && (
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Project Submitted Successfully!</h3>
                  <p className="text-sm text-green-600 mb-4">
                    Your project has been registered on the blockchain and assigned to the selected verifier.
                  </p>
                  <p className="text-xs text-gray-500">
                    Redirecting to your projects dashboard...
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
