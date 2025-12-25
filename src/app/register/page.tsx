'use client';
import { useState } from 'react';
import Link from 'next/link';
import BlockchainAuth from '../../components/BlockchainAuth';

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    organizationType: '',
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    description: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContinue = () => {
    // Validate required fields
    const requiredFields = ['organizationType', 'organizationName', 'contactPerson', 'email', 'phone'];
    const isValid = requiredFields.every(field => formData[field].trim() !== '');
    
    if (isValid) {
      setCurrentStep(2);
    } else {
      alert('Please fill in all required fields');
    }
  };

  const handleRegistrationSuccess = () => {
    // This will be called after successful blockchain registration
    setCurrentStep(3);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12">
                <img
                  src="/images/carbonseva-logo.jpg"
                  alt="CarbonSeva Logo"
                  className="w-full h-full rounded-full object-cover border-2 border-emerald-500"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CarbonSeva</h1>
                <p className="text-xs text-gray-600">National Blue Carbon Registry</p>
              </div>
            </div>

            {/* Back to Home */}
            <Link 
              href="/"
              className="flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                currentStep >= 1 ? 'bg-blue-500' : 'bg-gray-300'
              }`}>
                1
              </div>
              <span className={`text-sm font-medium ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-500'}`}>
                Organization Details
              </span>
            </div>
            
            <div className={`w-20 h-1 ${currentStep >= 2 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
            
            <div className="flex items-center space-x-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                currentStep >= 2 ? 'bg-blue-500' : 'bg-gray-300'
              }`}>
                2
              </div>
              <span className={`text-sm font-medium ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-500'}`}>
                Wallet Configuration
              </span>
            </div>
            
            <div className={`w-20 h-1 ${currentStep >= 3 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            
            <div className="flex items-center space-x-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                currentStep >= 3 ? 'bg-green-500' : 'bg-gray-300'
              }`}>
                3
              </div>
              <span className={`text-sm font-medium ${currentStep >= 3 ? 'text-green-600' : 'text-gray-500'}`}>
                Complete
              </span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Form/Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {currentStep === 1 ? (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Organization Registration</h2>
                
                <div className="space-y-6">
                  {/* Organization Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Organization Type *
                    </label>
                    <select
                      name="organizationType"
                      value={formData.organizationType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      required
                    >
                      <option value="">Select Organization Type</option>
                      <option value="ngo">NGO (Non-Governmental Organization)</option>
                      <option value="community">Community Organization</option>
                      <option value="panchayat">Panchayat</option>
                      <option value="verifier">Verifier</option>
                    </select>
                  </div>

                  {/* Organization Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Organization Name *
                    </label>
                    <input
                      type="text"
                      name="organizationName"
                      value={formData.organizationName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Enter organization name"
                      required
                    />
                  </div>

                  {/* Contact Person */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Enter contact person name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Enter email address"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Enter phone number"
                      required
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Enter address"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder="Brief description of your organization"
                    />
                  </div>

                  {/* Continue Button */}
                  <button
                    onClick={handleContinue}
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Continue to Wallet Configuration
                  </button>
                </div>
              </div>
            ) : currentStep === 2 ? (
              <div>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Wallet Configuration</h2>
                  <p className="text-gray-600">Connect your MetaMask wallet to complete registration</p>
                </div>

                {/* Registration Summary */}
                <div className="bg-gray-50 rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Registration Summary</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Organization:</p>
                      <p className="font-medium text-gray-900">{formData.organizationName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Type:</p>
                      <p className="font-medium text-gray-900 capitalize">{formData.organizationType}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Contact:</p>
                      <p className="font-medium text-gray-900">{formData.contactPerson}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Email:</p>
                      <p className="font-medium text-gray-900">{formData.email}</p>
                    </div>
                  </div>
                </div>

                {/* Blockchain Auth Component */}
                <BlockchainAuth 
                  formData={formData} 
                  onSuccess={handleRegistrationSuccess}
                  isLoginMode={false}
                />

                {/* Back Button */}
                <div className="mt-6">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="w-full text-gray-600 hover:text-gray-900 font-medium py-2 transition-colors"
                  >
                    Back to edit details
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Success Message */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Registration Successful!</h2>
                  <p className="text-xl text-gray-600 mb-6">
                    Welcome to CarbonSeva, {formData.organizationName}
                  </p>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-left">
                    <h3 className="text-lg font-semibold text-green-900 mb-3">What's Next?</h3>
                    <ul className="space-y-2 text-green-800">
                      <li className="flex items-start space-x-2">
                        <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Your organization is now registered on the blockchain</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Start creating blue carbon projects</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>Track your carbon credit verification progress</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => window.location.href = '/dashboard/proponent'}
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Side - Mangrove Image */}
          <div className="relative h-[600px] lg:h-[700px] rounded-2xl overflow-hidden shadow-xl">
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: 'url(/images/mangrove-hero.jpg)' }}
            >
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            
            {/* Overlay Content */}
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h3 className="text-2xl font-bold mb-2">
                Environment Conservation & Governance 
              </h3>
              <p className="text-lg opacity-90">
                Join the movement for coastal ecosystem restoration and carbon credit verification
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
