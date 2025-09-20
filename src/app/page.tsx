'use client';

import React from 'react';
import MetaMaskAuth from '../components/MetaMaskAuth';

export default function Home() {
  const handleAuthChange = (authState: any) => {
    console.log('Auth state changed:', authState);
  };

  const handleSignIn = (account: string) => {
    console.log('User signed in:', account);
  };

  const handleSignOut = () => {
    console.log('User signed out');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Web3 Quiz Application
        </h1>
        
        <MetaMaskAuth 
          onAuthChange={handleAuthChange}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
        />
      </div>
    </div>
  );
}
