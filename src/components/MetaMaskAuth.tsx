'use client';

import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

// Types
interface AuthState {
  isConnected: boolean;
  account: string | null;
  isConnecting: boolean;
  isAuthenticated: boolean;
}

interface MetaMaskAuthProps {
  onAuthChange?: (authState: AuthState) => void;
  onSignIn?: (account: string) => void;
  onSignOut?: () => void;
  children?: (authState: AuthState & { signIn: () => Promise<void>; signOut: () => void }) => React.ReactNode;
}

const MetaMaskAuth: React.FC<MetaMaskAuthProps> = ({ 
  onAuthChange, 
  onSignIn, 
  onSignOut,
  children 
}) => {
  const [authState, setAuthState] = useState<AuthState>({
    isConnected: false,
    account: null,
    isConnecting: false,
    isAuthenticated: false
  });

  // Check if MetaMask is installed
  const isMetaMaskInstalled = (): boolean => {
    return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';
  };

  // Update auth state and notify parent
  const updateAuthState = (newState: Partial<AuthState>) => {
    const updatedState = { ...authState, ...newState };
    setAuthState(updatedState);
    if (onAuthChange) {
      onAuthChange(updatedState);
    }
  };

  // Connect to MetaMask
  const connectWallet = async (): Promise<void> => {
    if (!isMetaMaskInstalled()) {
      alert('MetaMask is not installed. Please install MetaMask to continue.');
      return;
    }

    updateAuthState({ isConnecting: true });
    
    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      // Get provider and signer
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      updateAuthState({
        isConnected: true,
        account: signer.address,
        isConnecting: false
      });

      if (onSignIn) {
        onSignIn(signer.address);
      }

    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      updateAuthState({ isConnecting: false });
      
      if (error.code === 4001) {
        alert('User rejected the connection request.');
      } else {
        alert('Failed to connect wallet. Please try again.');
      }
    }
  };

  // Sign message for authentication
  const authenticate = async (): Promise<void> => {
    if (!authState.account) return;

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      // Generate random nonce
      const nonce = Math.random().toString(36).substring(2, 15);
      const message = `Sign this message to authenticate: ${nonce}`;
      
      // Sign the message
      const signature = await signer.signMessage(message);
      
      // Verify signature locally
      const recoveredAddress = ethers.verifyMessage(message, signature);
      const isVerified = recoveredAddress.toLowerCase() === authState.account.toLowerCase();
      
      if (isVerified) {
        updateAuthState({ isAuthenticated: true });
        alert('✅ Authentication successful!');
      } else {
        alert('❌ Authentication failed!');
      }
      
    } catch (error) {
      console.error('Authentication failed:', error);
      alert('❌ Authentication failed!');
    }
  };

  // Sign out
  const signOut = (): void => {
    updateAuthState({
      isConnected: false,
      account: null,
      isAuthenticated: false
    });
    
    if (onSignOut) {
      onSignOut();
    }
  };

  // Check existing connection on mount
  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

    const checkConnection = async () => {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        
        if (accounts.length > 0) {
          updateAuthState({
            isConnected: true,
            account: accounts[0].address
          });
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    };

    checkConnection();
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        signOut();
      } else {
        updateAuthState({
          isConnected: true,
          account: accounts[0],
          isAuthenticated: false // Reset authentication on account change
        });
      }
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  // If children function is provided, use render prop pattern
  if (children) {
    return (
      <>
        {children({
          ...authState,
          signIn: connectWallet,
          signOut: signOut
        })}
      </>
    );
  }

  // Default UI
  return (
    <div className="flex flex-col items-center space-y-4">
      {!authState.isConnected ? (
        <button
          onClick={connectWallet}
          disabled={authState.isConnecting}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {authState.isConnecting ? 'Connecting...' : 'Connect MetaMask'}
        </button>
      ) : (
        <div className="text-center space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-mono">
              {authState.account?.slice(0, 6)}...{authState.account?.slice(-4)}
            </span>
          </div>
          
          {!authState.isAuthenticated ? (
            <button
              onClick={authenticate}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Authenticate
            </button>
          ) : (
            <div className="text-green-600 font-medium">
              ✅ Authenticated
            </div>
          )}
          
          <button
            onClick={signOut}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
      on: (event: string, callback: (...args: any[]) => void) => void;
      removeListener: (event: string, callback: (...args: any[]) => void) => void;
    };
  }
}

export default MetaMaskAuth;
