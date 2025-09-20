'use client';

import React from 'react';
import MetaMaskAuth from './MetaMaskAuth';

// Example of using MetaMaskAuth with custom UI
const AuthExample: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">Custom Auth UI Example</h2>
      
      <MetaMaskAuth
        onAuthChange={(authState) => {
          console.log('Auth state:', authState);
        }}
        onSignIn={(account) => {
          console.log('Signed in:', account);
        }}
        onSignOut={() => {
          console.log('Signed out');
        }}
      >
        {({ isConnected, account, isAuthenticated, signIn, signOut }) => (
          <div className="space-y-4">
            {!isConnected ? (
              <button
                onClick={signIn}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Connect MetaMask
              </button>
            ) : (
              <div className="space-y-2">
                <div className="text-sm text-gray-600">
                  Connected: {account?.slice(0, 6)}...{account?.slice(-4)}
                </div>
                <div className="text-sm">
                  Status: {isAuthenticated ? '✅ Authenticated' : '❌ Not Authenticated'}
                </div>
                <button
                  onClick={signOut}
                  className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        )}
      </MetaMaskAuth>
    </div>
  );
};

export default AuthExample;
