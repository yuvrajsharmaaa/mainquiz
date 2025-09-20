'use client';

import React, { ReactNode } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import AuthButton from './AuthButton';

interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  fallback 
}) => {
  const { isConnected } = useWeb3();
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);

  // Check authentication status from localStorage
  React.useEffect(() => {
    const checkAuth = () => {
      const wasAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
      setIsAuthenticated(wasAuthenticated);
    };

    checkAuth();
    
    // Listen for storage changes (e.g., when user logs out in another tab)
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // If not connected or not authenticated, show auth component
  if (!isConnected || !isAuthenticated) {
    return fallback || <AuthButton />;
  }

  // If authenticated, show protected content
  return <>{children}</>;
};

export default ProtectedRoute;
