'use client';
import { useState, useCallback } from 'react';
import { getWriteContract, getReadContract } from '../lib/blockchain';
import { uploadUserProfile } from '../lib/ipfs';
import { ethers } from 'ethers';

export const useProjectSubmission = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('idle');
  const [transactionHash, setTransactionHash] = useState('');
  const [projectId, setProjectId] = useState('');
  const [ipfsHash, setIpfsHash] = useState('');

  const submitProjectToBlockchain = useCallback(async (projectData, verifierAddress) => {
    setIsSubmitting(true);
    setSubmissionStatus('preparing');

    try {
      console.log('🚀 Starting project submission...');
      
      // Step 0: Check if user is registered and has correct role
      setSubmissionStatus('checking_permissions');
      
      const readContract = await getReadContract();
      const currentAccount = await window.ethereum.request({ method: 'eth_accounts' });
      const userAddress = currentAccount[0];
      
      console.log('👤 Checking user permissions for:', userAddress);
      
      try {
        const userRole = await readContract.getUserRole(userAddress);
        const isRegistered = await readContract.isUserRegistered(userAddress);
        const userName = await readContract.getUserName(userAddress);
        
        console.log('📋 User status:', {
          address: userAddress,
          role: Number(userRole),
          isRegistered: isRegistered,
          userName: userName
        });
        
        if (!isRegistered || Number(userRole) === 0) {
          throw new Error(`❌ REGISTRATION REQUIRED: Your wallet (${userAddress.slice(0,8)}...) is not registered on CarbonSeva. Please go to /register and register as an NGO, Community, or Panchayat before submitting projects.`);
        }
        
        if (Number(userRole) > 3) { // Roles 1-3 are proponents, 4+ are verifiers/admin
          const roleNames = {4: 'Verifier', 5: 'Admin'};
          throw new Error(`❌ PERMISSION DENIED: Your account is registered as "${roleNames[Number(userRole)] || 'Unknown'}" which cannot submit projects. Only NGOs, Communities, and Panchayats can submit projects. Please use a different wallet or register a new account.`);
        }
        
        console.log('✅ User has permission to submit projects');
        
      } catch (permissionError) {
        console.error('❌ Permission check failed:', permissionError);
        throw permissionError; // Re-throw the detailed error
      }
      
      // Step 1: Prepare comprehensive project data for IPFS
      setSubmissionStatus('uploading_ipfs');
      
      // Validate required fields and provide proper defaults
      const projectTitle = projectData.projectTitle || 'Blue Carbon Restoration Project';
      const region = projectData.region || projectData.hostParty || 'Coastal Region';
      const coordinates = projectData.coordinates || '12.9716,77.5946'; // Default to Bangalore
      const area = Math.max(1, parseInt(projectData.projectArea) || 100); // Minimum 1 hectare
      
      console.log('📊 Validated parameters:', {
        projectTitle,
        region,
        coordinates,
        area
      });
      
      const completeProjectData = {
        // Basic project information
        projectTitle,
        hostParty: projectData.hostParty || region,
        hostPartyOrg: projectData.hostPartyOrg || projectData.organizationName,
        pddVersion: projectData.pddVersion || '1.0',
        
        // Location information  
        region,
        cities: projectData.cities || [],
        coordinates,
        projectArea: area.toString(),
        boundaryDescription: projectData.boundaryDescription || `${area} hectare coastal restoration site`,
        
        // Technical specifications
        baselineYear: projectData.baselineYear || '2023',
        projectStartDate: projectData.projectStartDate || new Date().toISOString().split('T')[0],
        monitoringYear: projectData.monitoringYear || '2024',
        creditingPeriodType: projectData.creditingPeriodType || 'Renewable',
        creditingPeriodDuration: projectData.creditingPeriodDuration || '10',
        operationalLifetime: projectData.operationalLifetime || '30',
        abovegroundBiomass: projectData.abovegroundBiomass || '0',
        ecosystemType: projectData.ecosystemType || 'Mangrove',
        projectType: 'blue_carbon',
        
        // Descriptions and plans
        projectDescription: projectData.projectDescription || 'Blue carbon ecosystem restoration and conservation project',
        baselineScenario: projectData.baselineScenario || 'Natural degradation of coastal ecosystems',
        projectTechnologies: projectData.projectTechnologies || ['Restoration', 'Conservation'],
        additionality: projectData.additionality || 'This project provides additional carbon sequestration beyond baseline scenario',
        reversalRisks: projectData.reversalRisks || 'Low risk due to community involvement and long-term monitoring',
        monitoringPlan: projectData.monitoringPlan || 'Annual monitoring of biomass and carbon storage',
        
        // Stakeholder information
        otherParticipant: projectData.otherParticipant || '',
        stakeholderConsultation: projectData.stakeholderConsultation || 'Community consultation conducted',
        environmentalAssessment: projectData.environmentalAssessment || 'Positive environmental impact expected',
        
        // Methodology
        appliedMethodologies: projectData.appliedMethodologies || ['UNFCCC Blue Carbon Methodology'],
        sectoralScope: projectData.sectoralScope || 'Blue Carbon',
        
        // Generated PDD content
        finalPDD: projectData.finalPDD || 'Project Design Document generated',
        
        // Submission metadata
        submissionTimestamp: new Date().toISOString(),
        status: 'submitted_for_verification',
        selectedVerifierAddress: verifierAddress,
        submittedBy: userAddress,
        methodology: 'UNFCCC_A6.4',
        version: '1.0',
        
        // File metadata
        uploadedAt: new Date().toISOString(),
        dataType: 'project_submission'
      };

      console.log('📤 Uploading comprehensive project data to IPFS...');
      
      const ipfsResult = await uploadUserProfile(completeProjectData);
      console.log('✅ IPFS Upload Result:', ipfsResult.ipfsHash);
      setIpfsHash(ipfsResult.ipfsHash);

      // Step 2: Submit to blockchain with validation
      setSubmissionStatus('submitting_blockchain');
      
      const contract = await getWriteContract();
      console.log('📝 Submitting to contract:', contract.target);

      // Final parameter validation
      console.log('🔍 Final contract parameters:', {
        name: projectTitle,
        state: region,
        coordinates: coordinates,
        area: area,
        ipfsHash: ipfsResult.ipfsHash
      });

      // Add gas estimation to catch errors early
      console.log('⛽ Estimating gas for transaction...');
      try {
        const estimatedGas = await contract.submitProject.estimateGas(
          projectTitle,
          region,
          coordinates,
          area,
          ipfsResult.ipfsHash
        );
        console.log('✅ Gas estimation successful:', estimatedGas.toString());
      } catch (gasError) {
        console.error('❌ Gas estimation failed:', gasError);
        throw new Error(`Transaction validation failed: Your wallet may not be properly registered or authorized to submit projects. Please check your registration status.`);
      }

      // Execute the transaction
      const tx = await contract.submitProject(
        projectTitle,           
        region,                 
        coordinates,            
        area,
        ipfsResult.ipfsHash,
        {
          gasLimit: 800000 // Increased gas limit
        }
      );

      console.log('📡 Transaction submitted:', tx.hash);
      setTransactionHash(tx.hash);
      setSubmissionStatus('confirming');

      // Wait for transaction confirmation
      const receipt = await tx.wait();
      console.log('✅ Transaction confirmed in block:', receipt.blockNumber);
      console.log('📋 Transaction receipt:', receipt);

      if (receipt.status === 0) {
        throw new Error('Transaction was mined but failed during execution. This usually means you do not have permission to submit projects or a validation rule failed.');
      }

      // Get project ID from events
      const projectSubmittedEvent = receipt.logs.find(log => {
        try {
          const parsedLog = contract.interface.parseLog(log);
          return parsedLog.name === 'ProjectSubmitted';
        } catch (e) {
          return false;
        }
      });

      let generatedProjectId = 'unknown';
      if (projectSubmittedEvent) {
        const parsedEvent = contract.interface.parseLog(projectSubmittedEvent);
        generatedProjectId = parsedEvent.args.projectId.toString();
        console.log('🎯 Project ID from event:', generatedProjectId);
      }
      
      setProjectId(generatedProjectId);
      setSubmissionStatus('completed');

      return {
        success: true,
        projectId: generatedProjectId,
        transactionHash: tx.hash,
        ipfsHash: ipfsResult.ipfsHash,
        projectTitle,
        area
      };

    } catch (error) {
      console.error('❌ Project submission error:', error);
      setSubmissionStatus('error');
      
      return {
        success: false,
        error: error.message
      };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const getSubmissionStatusText = (status) => {
    const statusMap = {
      'idle': 'Ready to submit',
      'preparing': 'Preparing project data...',
      'checking_permissions': 'Checking user permissions...',
      'uploading_ipfs': 'Uploading project data to IPFS...',
      'submitting_blockchain': 'Registering project on blockchain...',
      'confirming': 'Confirming registration...',
      'completed': 'Project submitted successfully!',
      'error': 'Submission failed'
    };
    return statusMap[status] || status;
  };

  return {
    isSubmitting,
    submissionStatus,
    transactionHash,
    projectId,
    ipfsHash,
    submitProjectToBlockchain,
    getSubmissionStatusText
  };
};
