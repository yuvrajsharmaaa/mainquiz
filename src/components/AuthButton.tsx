'use client';

import React, { useState } from 'react';
import { useWeb3 } from '../contexts/Web3Context';

const AuthButton: React.FC = () => {
  const { 
    account, 
    isConnected, 
    isConnecting, 
    connectWallet, 
    disconnectWallet, 
    signMessage,
    verifySignature,
    chainId 
  } = useWeb3();
  
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  // Generate a random nonce for authentication
  const generateNonce = (): string => {
    return `Welcome to Quiz App! Please sign this message to authenticate. Nonce: ${Math.random().toString(36).substring(2, 15)}`;
  };

  const handleConnect = async () => {
    try {
      await connectWallet();
    } catch (error) {
      console.error('Connection failed:', error);
    }
  };

  const handleAuthenticate = async () => {
    if (!account) return;

    setIsAuthenticating(true);
    try {
      const message = generateNonce();
      setAuthMessage(message);
      
      // Sign the message
      const signature = await signMessage(message);
      
      // Verify the signature
      const isValid = verifySignature(message, signature, account);
      
      if (isValid) {
        setIsAuthenticated(true);
        // Store authentication state in localStorage
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userAddress', account);
        localStorage.setItem('authSignature', signature);
      } else {
        alert('Authentication failed. Please try again.');
      }
    } catch (error) {
      console.error('Authentication failed:', error);
      alert('Authentication failed. Please try again.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    setIsAuthenticated(false);
    setAuthMessage('');
    // Clear authentication state
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userAddress');
    localStorage.removeItem('authSignature');
  };

  // Check if user was previously authenticated
  React.useEffect(() => {
    const wasAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    const storedAddress = localStorage.getItem('userAddress');
    
    if (wasAuthenticated && storedAddress === account) {
      setIsAuthenticated(true);
    }
  }, [account]);

  // Format address for display
  const formatAddress = (address: string): string => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // Check if on Avalanche network
  const isOnAvalanche = chainId === '0xa86a';

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Connect Your Wallet</h2>
          <p className="text-gray-600 mb-4">
            Connect your MetaMask wallet to access the quiz application
          </p>
        </div>
        
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isConnecting ? 'Connecting...' : 'Connect MetaMask'}
        </button>
        
        <p className="text-sm text-gray-500 text-center">
          Make sure you have MetaMask installed in your browser
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Authenticate</h2>
          <p className="text-gray-600 mb-2">
            Connected: {formatAddress(account)}
          </p>
          {!isOnAvalanche && (
            <p className="text-yellow-600 text-sm mb-2">
              ⚠️ Please switch to Avalanche network for best experience
            </p>
          )}
        </div>
        
        <button
          onClick={handleAuthenticate}
          disabled={isAuthenticating}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isAuthenticating ? 'Signing Message...' : 'Sign Message to Authenticate'}
        </button>
        
        <button
          onClick={handleDisconnect}
          className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-lg shadow-lg">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-2">✅ Authenticated</h2>
        <p className="text-gray-600 mb-2">
          Welcome, {formatAddress(account)}!
        </p>
        {isOnAvalanche ? (
          <p className="text-green-600 text-sm">🟢 Connected to Avalanche Network</p>
        ) : (
          <p className="text-yellow-600 text-sm">🟡 Connected to {chainId}</p>
        )}
      </div>
      
      <button
        onClick={handleDisconnect}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        Disconnect Wallet
      </button>
    </div>
  );
};

export default AuthButton;
