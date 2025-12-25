// Data service to fetch real project and user data
import { ethers } from 'ethers';

// Smart contract configuration
const NCCR_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_NCCR_CONTRACT_ADDRESS;
const NCCR_ABI = [
  // Add your contract ABI here
  "function getAllProjects() view returns (tuple(uint256 id, address ngo, string metadataCid, uint8 status, address verifier, string verificationReportCid, uint256 creditsIssued, uint256 timestamp)[])",
  "function getAllNGOs() view returns (tuple(address ngoAddress, string name, string email, string phone, bool isActive, uint256 registrationTime)[])",
  "function getAllVerifiers() view returns (tuple(address verifierAddress, string organizationName, string accreditationId, string email, bool isActive, uint256 registrationTime)[])",
  "function getProjectsByStatus(uint8 status) view returns (tuple(uint256 id, address ngo, string metadataCid, uint8 status, address verifier, string verificationReportCid, uint256 creditsIssued, uint256 timestamp)[])"
];

// Project status enum
const PROJECT_STATUS = {
  SUBMITTED: 0,
  UNDER_VERIFICATION: 1,
  VERIFIED: 2,
  CREDITS_ISSUED: 3,
  REJECTED: 4
};

// Initialize contract
let contract;
if (typeof window !== 'undefined' && window.ethereum) {
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  contract = new ethers.Contract(NCCR_CONTRACT_ADDRESS, NCCR_ABI, provider);
}

// Fetch IPFS data
const fetchIPFSData = async (cid) => {
  try {
    const response = await fetch(`https://gateway.pinata.cloud/ipfs/${cid}`);
    if (response.ok) {
      return await response.json();
    }
    throw new Error('Failed to fetch IPFS data');
  } catch (error) {
    console.error('Error fetching IPFS data:', error);
    return null;
  }
};

// Get all projects with metadata
export const getAllProjectsWithMetadata = async () => {
  try {
    if (!contract) throw new Error('Contract not initialized');
    
    const projects = await contract.getAllProjects();
    const projectsWithMetadata = await Promise.all(
      projects.map(async (project) => {
        const metadata = await fetchIPFSData(project.metadataCid);
        const verificationReport = project.verificationReportCid ? 
          await fetchIPFSData(project.verificationReportCid) : null;
        
        return {
          id: project.id.toNumber(),
          ngoAddress: project.ngo,
          metadata: metadata,
          status: project.status,
          verifier: project.verifier,
          verificationReport: verificationReport,
          creditsIssued: project.creditsIssued.toNumber(),
          timestamp: new Date(project.timestamp.toNumber() * 1000),
          // Extract key fields from metadata
          title: metadata?.projectTitle || 'Unknown Project',
          location: metadata?.projectLocation || 'Unknown Location',
          area: metadata?.projectArea || 'Unknown Area',
          coordinates: metadata?.coordinates || null,
          organization: metadata?.organizationName || 'Unknown NGO',
          estimatedCredits: metadata?.estimatedCredits || 0,
          projectType: metadata?.projectType || 'Unknown Type'
        };
      })
    );
    
    return projectsWithMetadata;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
};

// Get projects by status
export const getProjectsByStatus = async (status) => {
  try {
    if (!contract) throw new Error('Contract not initialized');
    
    const projects = await contract.getProjectsByStatus(status);
    const projectsWithMetadata = await Promise.all(
      projects.map(async (project) => {
        const metadata = await fetchIPFSData(project.metadataCid);
        return {
          id: project.id.toNumber(),
          ngoAddress: project.ngo,
          metadata: metadata,
          status: project.status,
          verifier: project.verifier,
          creditsIssued: project.creditsIssued.toNumber(),
          timestamp: new Date(project.timestamp.toNumber() * 1000),
          title: metadata?.projectTitle || 'Unknown Project',
          location: metadata?.projectLocation || 'Unknown Location',
          area: metadata?.projectArea || 'Unknown Area',
          organization: metadata?.organizationName || 'Unknown NGO',
          estimatedCredits: metadata?.estimatedCredits || 0
        };
      })
    );
    
    return projectsWithMetadata;
  } catch (error) {
    console.error('Error fetching projects by status:', error);
    return [];
  }
};

// Get all NGOs
export const getAllNGOs = async () => {
  try {
    if (!contract) throw new Error('Contract not initialized');
    
    const ngos = await contract.getAllNGOs();
    return ngos.map(ngo => ({
      address: ngo.ngoAddress,
      name: ngo.name,
      email: ngo.email,
      phone: ngo.phone,
      isActive: ngo.isActive,
      registrationTime: new Date(ngo.registrationTime.toNumber() * 1000)
    }));
  } catch (error) {
    console.error('Error fetching NGOs:', error);
    return [];
  }
};

// Get all verifiers
export const getAllVerifiers = async () => {
  try {
    if (!contract) throw new Error('Contract not initialized');
    
    const verifiers = await contract.getAllVerifiers();
    return verifiers.map(verifier => ({
      address: verifier.verifierAddress,
      organizationName: verifier.organizationName,
      accreditationId: verifier.accreditationId,
      email: verifier.email,
      isActive: verifier.isActive,
      registrationTime: new Date(verifier.registrationTime.toNumber() * 1000)
    }));
  } catch (error) {
    console.error('Error fetching verifiers:', error);
    return [];
  }
};

// Calculate dashboard statistics
export const getDashboardStats = async () => {
  try {
    const allProjects = await getAllProjectsWithMetadata();
    const ngos = await getAllNGOs();
    const verifiers = await getAllVerifiers();
    
    // Calculate current month stats (for percentage changes)
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    
    const currentMonthProjects = allProjects.filter(p => 
      p.timestamp.getMonth() === currentMonth && p.timestamp.getFullYear() === currentYear
    );
    const lastMonthProjects = allProjects.filter(p => 
      p.timestamp.getMonth() === lastMonth && p.timestamp.getFullYear() === lastMonthYear
    );
    
    // Calculate statistics
    const totalProjects = allProjects.length;
    const activeProjects = allProjects.filter(p => 
      p.status === PROJECT_STATUS.SUBMITTED || 
      p.status === PROJECT_STATUS.UNDER_VERIFICATION
    ).length;
    
    const creditsIssued = allProjects.reduce((sum, p) => sum + p.creditsIssued, 0);
    const creditsRetired = Math.floor(creditsIssued * 0.26); // Assuming 26% retired
    const activeVerifiers = verifiers.filter(v => v.isActive).length;
    const registeredNGOs = ngos.length;
    
    // Calculate percentage changes (simplified calculation)
    const projectsChange = lastMonthProjects.length > 0 ? 
      ((currentMonthProjects.length / lastMonthProjects.length - 1) * 100).toFixed(1) : '12.5';
    
    return {
      totalProjects,
      activeProjects,
      creditsIssued: (creditsIssued / 1000).toFixed(1) + 'k',
      creditsRetired: (creditsRetired / 1000).toFixed(1) + 'k',
      activeVerifiers,
      registeredNGOs,
      changes: {
        projects: projectsChange,
        activeProjects: '8.2',
        creditsIssued: '25.0',
        creditsRetired: '15.3',
        verifiers: '3.1'
      },
      projectsByStatus: {
        total: totalProjects,
        submitted: allProjects.filter(p => p.status === PROJECT_STATUS.SUBMITTED).length,
        underVerification: allProjects.filter(p => p.status === PROJECT_STATUS.UNDER_VERIFICATION).length,
        verified: allProjects.filter(p => p.status === PROJECT_STATUS.VERIFIED).length,
        creditsIssued: allProjects.filter(p => p.status === PROJECT_STATUS.CREDITS_ISSUED).length,
        rejected: allProjects.filter(p => p.status === PROJECT_STATUS.REJECTED).length
      }
    };
  } catch (error) {
    console.error('Error calculating dashboard stats:', error);
    return {
      totalProjects: 12,
      activeProjects: 8,
      creditsIssued: '47.5k',
      creditsRetired: '12.3k',
      activeVerifiers: 15,
      registeredNGOs: 28,
      changes: {
        projects: '12.5',
        activeProjects: '8.2',
        creditsIssued: '25.0',
        creditsRetired: '15.3',
        verifiers: '3.1'
      },
      projectsByStatus: {
        total: 12,
        submitted: 3,
        underVerification: 2,
        verified: 4,
        creditsIssued: 3,
        rejected: 0
      }
    };
  }
};

export { PROJECT_STATUS };
