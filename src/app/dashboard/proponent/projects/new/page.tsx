'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewProject() {
  const router = useRouter();
  const [currentTab, setCurrentTab] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Basic Information
    projectTitle: '',
    hostParty: 'India',
    pddVersion: '1.0',
    projectDescription: '',
    ecosystemType: '',
    projectType: 'Removals Activity',
    
    // Location
    region: '',
    cities: '',
    coordinates: '',
    projectArea: '',
    boundaryDescription: '',
    
    // Technical
    baselineYear: new Date().getFullYear() - 1,
    projectStartDate: '',
    monitoringYear: new Date().getFullYear(),
    creditingPeriodType: 'Fixed',
    creditingPeriodDuration: 10,
    operationalLifetime: 30,
    abovegroundBiomass: '',
    baselineScenario: '',
    projectTechnologies: '',
    
    // Participants
    hostPartyOrg: '',
    otherParticipant: '',
    stakeholderConsultation: '',
    environmentalAssessment: '',
    
    // Methodology
    appliedMethodologies: '',
    sectoralScope: '',
    additionality: '',
    reversalRisks: '',
    monitoringPlan: ''
  });

  const tabs = [
    { name: 'Basic Info'},
    { name: 'Location'},
    { name: 'Technical'},
    { name: 'Participants'},
    { name: 'Methodology'}
  ];



  const ecosystemTypes = [
    'Mangrove Forests',
    'Salt Marshes',
    'Seagrass Meadows',
    'Kelp Forests',
    'Coastal Wetlands',
    'Tidal Flats'
  ];

  const hostParties = [
    'India',
    'Bangladesh',
    'Sri Lanka',
    'Maldives',
    'Other'
  ];

  const appliedMethodologiesOptions = [
    'VM0033 - Methodology for Tidal Wetland and Seagrass Restoration',
    'VM0007 - REDD+ Methodology Framework',
    'VM0024 - Methodology for Coastal Wetland Creation',
    'Custom Methodology'
  ];

  const sectoralScopeOptions = [
    '14. AFOLU',
    '15. Waste handling and disposal',
    '1. Energy industries (renewable/non-renewable sources)',
    'Other'
  ];

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (currentTab < tabs.length - 1) {
      setCurrentTab(currentTab + 1);
    }
  };

  const handlePrevious = () => {
    if (currentTab > 0) {
      setCurrentTab(currentTab - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      console.log('Generating Official UNFCCC PDD with data:', formData);
      // Store form data in localStorage temporarily
      localStorage.setItem('pdd_form_data', JSON.stringify(formData));
      // Navigate to PDD review page
      router.push('/dashboard/proponent/projects/review');
    } catch (error) {
      console.error('Error submitting project:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderBasicInfo = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.projectTitle}
          onChange={(e) => handleInputChange('projectTitle', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="Enter project title"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Host Party <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.hostParty}
            onChange={(e) => handleInputChange('hostParty', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            required
          >
            {hostParties.map(party => (
              <option key={party} value={party}>{party}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PDD Version
          </label>
          <input
            type="text"
            value={formData.pddVersion}
            onChange={(e) => handleInputChange('pddVersion', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="1.0"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Purpose & Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.projectDescription}
          onChange={(e) => handleInputChange('projectDescription', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Describe the project objectives, activities, and expected outcomes..."
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ecosystem Type <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.ecosystemType}
            onChange={(e) => handleInputChange('ecosystemType', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            required
          >
            <option value="">Select ecosystem type</option>
            {ecosystemTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Type
          </label>
          <select
            value={formData.projectType}
            onChange={(e) => handleInputChange('projectType', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            <option value="Removals Activity">Removals Activity</option>
            <option value="Conservation Activity">Conservation Activity</option>
            <option value="Restoration Activity">Restoration Activity</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderLocation = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Region/State/Province <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.region}
            onChange={(e) => handleInputChange('region', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="e.g., West Bengal, Kerala, Tamil Nadu"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cities/Towns/Communities
          </label>
          <input
            type="text"
            value={formData.cities}
            onChange={(e) => handleInputChange('cities', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="e.g., Kolkata, Kochi, Chennai"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Geographic Coordinates <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.coordinates}
            onChange={(e) => handleInputChange('coordinates', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="e.g., 21.9497, 88.1943"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Format: latitude, longitude</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Area (hectares) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.projectArea}
            onChange={(e) => handleInputChange('projectArea', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="e.g., 500"
            min="1"
            max="50000"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Boundary Description
        </label>
        <textarea
          value={formData.boundaryDescription}
          onChange={(e) => handleInputChange('boundaryDescription', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Describe the project boundaries, including GPS coordinates of key boundary points..."
        />
      </div>
    </div>
  );

  const renderTechnical = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Baseline Year <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.baselineYear}
            onChange={(e) => handleInputChange('baselineYear', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            min="2000"
            max={new Date().getFullYear()}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Start Date
          </label>
          <input
            type="date"
            value={formData.projectStartDate}
            onChange={(e) => handleInputChange('projectStartDate', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Monitoring Year
          </label>
          <input
            type="number"
            value={formData.monitoringYear}
            onChange={(e) => handleInputChange('monitoringYear', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            min="2020"
            max={new Date().getFullYear() + 50}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Crediting Period Type
          </label>
          <select
            value={formData.creditingPeriodType}
            onChange={(e) => handleInputChange('creditingPeriodType', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            <option value="Fixed">Fixed</option>
            <option value="Renewable">Renewable</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Crediting Period Duration (years)
          </label>
          <input
            type="number"
            value={formData.creditingPeriodDuration}
            onChange={(e) => handleInputChange('creditingPeriodDuration', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            min="1"
            max="30"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Expected Operational Lifetime (years)
          </label>
          <input
            type="number"
            value={formData.operationalLifetime}
            onChange={(e) => handleInputChange('operationalLifetime', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            min="10"
            max="100"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom Aboveground Biomass (tonnes C/ha)
        </label>
        <input
          type="number"
          value={formData.abovegroundBiomass}
          onChange={(e) => handleInputChange('abovegroundBiomass', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="e.g., 150"
          min="0"
          step="0.1"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Baseline Scenario Description
        </label>
        <textarea
          value={formData.baselineScenario}
          onChange={(e) => handleInputChange('baselineScenario', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Describe the most likely scenario in the absence of the project..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Technologies/Measures
        </label>
        <textarea
          value={formData.projectTechnologies}
          onChange={(e) => handleInputChange('projectTechnologies', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Describe the technologies, practices, and measures to be implemented..."
        />
      </div>
    </div>
  );

  const renderParticipants = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Host Party Organization <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.hostPartyOrg}
            onChange={(e) => handleInputChange('hostPartyOrg', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="Organization name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Other Participant
          </label>
          <input
            type="text"
            value={formData.otherParticipant}
            onChange={(e) => handleInputChange('otherParticipant', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="Partner organization name (optional)"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Stakeholder Consultation Summary
        </label>
        <textarea
          value={formData.stakeholderConsultation}
          onChange={(e) => handleInputChange('stakeholderConsultation', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Summarize stakeholder consultation process and feedback received..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Environmental & Social Assessment
        </label>
        <textarea
          value={formData.environmentalAssessment}
          onChange={(e) => handleInputChange('environmentalAssessment', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Describe environmental and social impacts, mitigation measures..."
        />
      </div>
    </div>
  );

  const renderMethodology = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Applied Methodologies
          </label>
          <select
            value={formData.appliedMethodologies}
            onChange={(e) => handleInputChange('appliedMethodologies', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            <option value="">Select methodology</option>
            {appliedMethodologiesOptions.map(method => (
              <option key={method} value={method}>{method}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sectoral Scope
          </label>
          <select
            value={formData.sectoralScope}
            onChange={(e) => handleInputChange('sectoralScope', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            <option value="">Select sectoral scope</option>
            {sectoralScopeOptions.map(scope => (
              <option key={scope} value={scope}>{scope}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additionality Demonstration
        </label>
        <textarea
          value={formData.additionality}
          onChange={(e) => handleInputChange('additionality', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Demonstrate how the project is additional to business-as-usual..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Reversal Risks & Mitigation
        </label>
        <textarea
          value={formData.reversalRisks}
          onChange={(e) => handleInputChange('reversalRisks', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Identify potential risks and mitigation strategies..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Monitoring Plan
        </label>
        <textarea
          value={formData.monitoringPlan}
          onChange={(e) => handleInputChange('monitoringPlan', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          placeholder="Describe monitoring procedures, frequency, and parameters..."
        />
      </div>
    </div>
  );

  const renderCurrentTab = () => {
    switch (currentTab) {
      case 0: return renderBasicInfo();
      case 1: return renderLocation();
      case 2: return renderTechnical();
      case 3: return renderParticipants();
      case 4: return renderMethodology();
      default: return renderBasicInfo();
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url("/images/ocean-background.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          filter: 'brightness(0.3)'
        }}
      />
      
      {/* Overlay */}
      <div className="fixed inset-0 z-10" style={{ backgroundColor: 'rgba(0, 105, 137, 0.1)' }} />

      {/* Content */}
      <div className="relative z-20 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <img
                src="/images/carbonseva-logo.jpg"
                alt="CarbonSeva Logo"
                className="w-12 h-12 rounded-full border-2 border-white shadow-lg"
              />
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-white">Create New Project</h1>
                <p className="text-white/80">Together for a greener tomorrow</p>
              </div>
            </div>
          </div>

          {/* Main Form Container */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
            
            {/* Tab Navigation */}
            <div className="border-b border-gray-200 bg-white/90">
              <div className="px-6 py-4">
                <div className="flex flex-wrap justify-center space-x-1">
                  {tabs.map((tab, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTab(index)}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 mb-2 ${
                        currentTab === index
                          ? 'text-white shadow-md transform scale-105'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                      style={{
                        backgroundColor: currentTab === index ? '#006989' : 'transparent'
                      }}
                    >
                      <span className="text-lg">{tab.icon}</span>
                      <span className="hidden sm:inline">{tab.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-6 lg:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {tabs[currentTab].name}
                </h2>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${((currentTab + 1) / tabs.length) * 100}%`,
                      backgroundColor: '#006989'
                    }}
                  />
                </div>
              </div>

              {/* Tab Content */}
              {renderCurrentTab()}
            </div>

            {/* Navigation Buttons */}
            <div className="bg-gray-50/90 px-6 lg:px-8 py-4 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0">
                <button
                  onClick={handlePrevious}
                  disabled={currentTab === 0}
                  className="flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Previous</span>
                </button>

                {currentTab === tabs.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex items-center justify-center space-x-2 px-8 py-3 rounded-lg text-white font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    style={{ backgroundColor: '#006989' }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Generating PDD...</span>
                      </>
                    ) : (
                      <>
                        <span>Generate PDD & Select Verifier</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center justify-center space-x-2 px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-all duration-200"
                    style={{ backgroundColor: '#006989' }}
                  >
                    <span>Next</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
