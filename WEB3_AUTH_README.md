# Web3 Authentication with MetaMask

This application implements a complete Web3 authentication system using MetaMask with the following features:

## Features

### 🔐 Authentication Flow
- **MetaMask Detection**: Automatically detects if MetaMask is installed
- **Wallet Connection**: Prompts user to connect their MetaMask wallet
- **Message Signing**: Uses `signMessage` for secure authentication
- **Signature Verification**: Verifies signed messages to prove wallet ownership
- **Persistent Authentication**: Maintains login state across browser sessions

### 🌐 Avalanche Network Support
- **Auto Network Addition**: Automatically adds Avalanche network to MetaMask if not present
- **Network Switching**: Prompts users to switch to Avalanche network
- **Network Detection**: Shows current network status in the UI

### 🛡️ Security Features
- **Nonce-based Authentication**: Uses random nonces for each authentication attempt
- **Signature Verification**: Cryptographically verifies message signatures
- **Local Storage**: Securely stores authentication state
- **Account Change Detection**: Automatically handles account switches

## How It Works

### 1. Connection Flow
```typescript
// User clicks "Connect MetaMask"
await window.ethereum.request({ method: 'eth_requestAccounts' });

// Get provider and signer
const provider = new ethers.BrowserProvider(window.ethereum);
const signer = await provider.getSigner();
```

### 2. Authentication Flow
```typescript
// Generate random nonce
const message = `Welcome to Quiz App! Please sign this message to authenticate. Nonce: ${Math.random().toString(36).substring(2, 15)}`;

// Sign the message
const signature = await signer.signMessage(message);

// Verify signature
const isValid = ethers.verifyMessage(message, signature);
```

### 3. Avalanche Network Integration
```typescript
// Auto-add Avalanche network
await window.ethereum.request({
  method: 'wallet_addEthereumChain',
  params: [{
    chainId: '0xA86A',  // Hex for 43114
    chainName: 'Avalanche Network',
    nativeCurrency: {
      name: 'AVAX',
      symbol: 'AVAX',
      decimals: 18
    },
    rpcUrls: ['https://api.avax.network/ext/bc/C/rpc'],
    blockExplorerUrls: ['https://snowtrace.io']
  }]
});
```

## Components

### Web3Context (`src/contexts/Web3Context.tsx`)
- Manages global Web3 state
- Handles MetaMask connection and disconnection
- Provides authentication methods
- Manages network switching

### AuthButton (`src/components/AuthButton.tsx`)
- Handles the complete authentication flow
- Shows connection status and user address
- Manages message signing and verification
- Provides disconnect functionality

### ProtectedRoute (`src/components/ProtectedRoute.tsx`)
- Wraps protected content
- Shows authentication UI when not authenticated
- Maintains authentication state

### QuizApp (`src/components/QuizApp.tsx`)
- Example protected component
- Demonstrates authenticated user experience
- Shows user address and network information

## Usage

1. **Install Dependencies**:
   ```bash
   npm install ethers
   ```

2. **Wrap Your App**:
   ```tsx
   import { Web3Provider } from './contexts/Web3Context';
   
   function App() {
     return (
       <Web3Provider>
         <YourApp />
       </Web3Provider>
     );
   }
   ```

3. **Use Authentication**:
   ```tsx
   import { useWeb3 } from './contexts/Web3Context';
   
   function MyComponent() {
     const { account, isConnected, connectWallet } = useWeb3();
     
     if (!isConnected) {
       return <button onClick={connectWallet}>Connect Wallet</button>;
     }
     
     return <div>Welcome, {account}!</div>;
   }
   ```

4. **Protect Routes**:
   ```tsx
   import ProtectedRoute from './components/ProtectedRoute';
   
   function App() {
     return (
       <ProtectedRoute>
         <YourProtectedContent />
       </ProtectedRoute>
     );
   }
   ```

## Security Considerations

- **Message Signing**: Always use unique nonces for authentication
- **Signature Verification**: Verify signatures on both frontend and backend
- **Network Validation**: Validate that users are on the correct network
- **Account Changes**: Handle account switches gracefully
- **Local Storage**: Consider using more secure storage for production

## Backend Integration

For production use, you should also verify signatures on your backend:

```javascript
// Backend verification example
const ethers = require('ethers');

function verifySignature(message, signature, expectedAddress) {
  try {
    const recoveredAddress = ethers.verifyMessage(message, signature);
    return recoveredAddress.toLowerCase() === expectedAddress.toLowerCase();
  } catch (error) {
    return false;
  }
}
```

## Testing

1. Install MetaMask browser extension
2. Create or import a wallet
3. Run the application: `npm run dev`
4. Click "Connect MetaMask" and approve the connection
5. Sign the authentication message
6. Access the protected quiz content

## Network Configuration

The application is configured for Avalanche C-Chain:
- **Chain ID**: 43114 (0xA86A)
- **RPC URL**: https://api.avax.network/ext/bc/C/rpc
- **Block Explorer**: https://snowtrace.io
- **Native Token**: AVAX

You can modify the network configuration in `Web3Context.tsx` if needed.
