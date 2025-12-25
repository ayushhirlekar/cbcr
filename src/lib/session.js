// Session management for CarbonSeva

export const getSession = () => {
  if (typeof window === 'undefined') return null;
  
  try {
    const sessionData = localStorage.getItem('carbonseva_session');
    return sessionData ? JSON.parse(sessionData) : null;
  } catch (error) {
    console.error('Error reading session:', error);
    return null;
  }
};

export const clearSession = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('carbonseva_session');
  }
};

export const isValidSession = (session) => {
  if (!session) return false;
  
  // Check if session has required fields
  const requiredFields = ['address', 'role', 'organizationName', 'isBlockchainAuth'];
  const hasAllFields = requiredFields.every(field => session.hasOwnProperty(field));
  
  if (!hasAllFields) return false;
  
  // Check if session is not too old (24 hours)
  const sessionAge = Date.now() - new Date(session.loginTime).getTime();
  const maxAge = 24 * 60 * 60 * 1000; // 24 hours
  
  return sessionAge <= maxAge;
};

export const getSessionDashboardRoute = (session) => {
  if (!isValidSession(session)) return '/';
  
  const routes = {
    1: '/dashboard/proponent',  // NGO
    2: '/dashboard/proponent',  // Community
    3: '/dashboard/proponent',  // Panchayat
    4: '/dashboard/verifier',   // Verifier
    5: '/dashboard/admin'       // NCCR Admin
  };
  
  return routes[session.role] || '/';
};

export const requireAuth = () => {
  const session = getSession();
  
  if (!isValidSession(session)) {
    // Redirect to login if no valid session
    window.location.href = '/login';
    return null;
  }
  
  return session;
};
