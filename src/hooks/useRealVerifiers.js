'use client';
import { useState, useEffect, useCallback } from 'react';
import { getReadContract } from '../lib/blockchain';
import { getUserProfile } from '../lib/ipfs';
import { ethers } from 'ethers';

export const useRealVerifiers = () => {
  const [verifiers, setVerifiers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRealVerifiers = useCallback(async () => {
    setIsLoading(true);
    console.log('🔍 FETCHING REAL VERIFIERS - FORCED');
    
    try {
      // Get contract
      const contract = await getReadContract();
      
      console.log('📡 Contract result:', !!contract);
      
      if (!contract) {
        console.log('❌ No contract available - blockchain not connected');
        setVerifiers([
          {
            address: '0x1234567890123456789012345678901234567890',
            name: 'BLOCKCHAIN NOT CONNECTED - Demo Verifier',
            email: 'demo@verifier.com',
            accreditation: 'DEMO-001',
            specialization: 'Demo Data (Blockchain Connection Failed)',
            isReal: false
          }
        ]);
        setIsLoading(false);
        return;
      }

      console.log('✅ Contract available, fetching events...');

      // FIXED: Create provider directly instead of using contract.provider
      const provider = new ethers.BrowserProvider(window.ethereum);
      const currentBlock = await provider.getBlockNumber();
      
      console.log('📡 Current block:', currentBlock);
      
      // Get ALL UserReg events
      const filter = contract.filters.UserReg();
      const events = await contract.queryFilter(filter, Math.max(0, currentBlock - 5000), currentBlock);
      
      console.log('📋 RAW EVENTS FOUND:', events.length);
      
      // Debug: Show ALL events
      events.forEach((event, i) => {
        console.log(`Event ${i + 1}:`, {
          user: event.args.user,
          role: Number(event.args.role),
          name: event.args.name,
          ipfs: event.args.ipfsHash
        });
      });
      
      // Find verifiers by checking IPFS data
      const realVerifiers = [];
      
      for (const event of events) {
        try {
          const ipfsHash = event.args.ipfsHash;
          
          console.log(`🔍 Processing user: ${event.args.name} with IPFS: ${ipfsHash}`);
          
          if (ipfsHash && ipfsHash.length > 10) {
            try {
              const profileData = await getUserProfile(ipfsHash);
              console.log('📋 Profile data for', event.args.name, ':', profileData);
              
              // Check if organizationType is 'verifier'
              if (profileData.organizationType === 'verifier') {
                console.log('✅ FOUND VERIFIER:', profileData.organizationName);
                
                realVerifiers.push({
                  address: event.args.user,
                  name: profileData.organizationName || event.args.name,
                  email: profileData.email || 'Contact via blockchain',
                  phone: profileData.phone || 'Not provided',
                  contactPerson: profileData.contactPerson || 'Not provided',
                  accreditation: `NCCR-VER-${event.args.user.slice(-4).toUpperCase()}`,
                  specialization: 'Blue Carbon Projects',
                  organizationName: profileData.organizationName,
                  registrationDate: profileData.uploadedAt,
                  isReal: true,
                  role: Number(event.args.role),
                  ipfsHash: ipfsHash,
                  transactionHash: event.transactionHash,
                  blockNumber: event.blockNumber
                });
              } else {
                console.log('❌ Not a verifier:', profileData.organizationType);
              }
            } catch (ipfsError) {
              console.warn('⚠️ IPFS error for', event.args.name, ':', ipfsError.message);
            }
          } else {
            console.log('❌ No IPFS hash for:', event.args.name);
          }
        } catch (error) {
          console.error('❌ Error processing event:', error);
        }
      }
      
      console.log('🎯 FINAL REAL VERIFIERS FOUND:', realVerifiers.length);
      console.log('📊 Verifier details:', realVerifiers);
      
      if (realVerifiers.length === 0) {
        console.log('❌ NO REAL VERIFIERS FOUND - using demo');
        setVerifiers([
          {
            address: '0x1234567890123456789012345678901234567890',
            name: 'No Real Verifiers Found',
            email: 'demo@verifier.com',
            accreditation: 'DEMO-001',
            specialization: 'No verifiers registered yet',
            isReal: false
          }
        ]);
      } else {
        console.log('🎉 Setting real verifiers:', realVerifiers.length);
        setVerifiers(realVerifiers);
      }
      
    } catch (error) {
      console.error('❌ FETCH ERROR:', error);
      setError(error.message);
      setVerifiers([
        {
          address: '0x1234567890123456789012345678901234567890',
          name: 'Error Loading Verifiers',
          email: 'error@demo.com',
          accreditation: 'ERROR-001',
          specialization: 'Error: ' + error.message,
          isReal: false
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRealVerifiers();
  }, [fetchRealVerifiers]);

  return {
    verifiers,
    isLoading,
    error,
    refreshVerifiers: fetchRealVerifiers
  };
};
