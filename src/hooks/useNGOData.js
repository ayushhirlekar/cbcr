'use client';
import { useState, useEffect, useCallback } from 'react';

export const useNGOData = () => {
  const [userSession, setUserSession] = useState(null);
  const [projects, setProjects] = useState([]);
  const [verifiers, setVerifiers] = useState([]);
  const [tokenBalance, setTokenBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    projectsSubmitted: 0,
    projectsVerified: 0,
    pendingApprovals: 0,
    creditsEarned: 0
  });

  // Load user session ONCE on mount
  useEffect(() => {
    try {
      const sessionData = localStorage.getItem('carbonseva_session');
      if (sessionData) {
        setUserSession(JSON.parse(sessionData));
      }
    } catch (error) {
      console.error('Error loading session:', error);
    }
    setIsLoading(false); // Always set loading to false after checking session
  }, []); // Empty dependency array - only run once

  // Set demo data when user session is available
  useEffect(() => {
    if (userSession && userSession.address) {
      // Set demo projects
      const demoProjects = [
        {
          id: '1',
          name: 'Sundarbans Mangrove Restoration',
          state: 'West Bengal',
          coordinates: '21.9497, 88.1943',
          status: 'submitted',
          submissionDate: new Date().toLocaleDateString(),
          area: 500,
          estimatedCredits: 15000,
          ipfsHash: 'demo-hash-1'
        },
        {
          id: '2', 
          name: 'Kerala Backwater Conservation',
          state: 'Kerala',
          coordinates: '9.4981, 76.3388',
          status: 'verified',
          submissionDate: new Date(Date.now() - 30*24*60*60*1000).toLocaleDateString(),
          area: 300,
          estimatedCredits: 12000,
          ipfsHash: 'demo-hash-2'
        }
      ];

      setProjects(demoProjects);

      // Set demo verifiers
      const demoVerifiers = [
        {
          address: '0x1234567890123456789012345678901234567890',
          name: 'TERI Verification Services',
          ipfsHash: '',
          email: 'verification@teri.res.in',
          accreditation: 'NCCR-VER-001'
        },
        {
          address: '0x2345678901234567890123456789012345678901',
          name: 'TCS Environmental Solutions',
          ipfsHash: '',
          email: 'bluecarbon@tcs.com',
          accreditation: 'NCCR-VER-002'
        }
      ];

      setVerifiers(demoVerifiers);

      // Calculate stats
      const submitted = demoProjects.length;
      const verified = demoProjects.filter(p => p.status === 'verified').length;
      const pending = demoProjects.filter(p => p.status === 'submitted').length;
      const credits = demoProjects.reduce((sum, p) => sum + (p.estimatedCredits || 0), 0);

      setStats({
        projectsSubmitted: submitted,
        projectsVerified: verified, 
        pendingApprovals: pending,
        creditsEarned: credits
      });

      setTokenBalance(credits);
    }
  }, [userSession]); // Only depend on userSession

  // Refresh data function (memoized to prevent re-creation)
  const refreshData = useCallback(() => {
    console.log('Refreshing NGO data...');
    // For demo purposes, just re-trigger the effect above
    if (userSession) {
      // Data is already set in the useEffect above
      console.log('Data refreshed');
    }
  }, [userSession]);

  return {
    userSession,
    projects,
    verifiers,
    tokenBalance,
    stats,
    isLoading,
    refreshData
  };
};
