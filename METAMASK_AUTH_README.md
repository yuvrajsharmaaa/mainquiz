# MetaMask Authentication Component

A standalone, reusable MetaMask authentication component for React applications.

## Features

- ✅ **Standalone**: No external dependencies or context providers needed
- ✅ **Simple API**: Easy to integrate into any React component
- ✅ **Custom UI**: Use your own UI with render props pattern
- ✅ **Event Callbacks**: Get notified of auth state changes
- ✅ **Auto-reconnection**: Remembers connection on page refresh
- ✅ **Account Switching**: Handles MetaMask account changes
- ✅ **Message Signing**: Secure authentication with message signing

## Basic Usage

```tsx
import MetaMaskAuth from './components/MetaMaskAuth';

function MyComponent() {
  return (
    <MetaMaskAuth 
      onAuthChange={(authState) => console.log('Auth changed:', authState)}
      onSignIn={(account) => console.log('Signed in:', account)}
      onSignOut={() => console.log('Signed out')}
    />
  );
}
```

## Custom UI Usage

```tsx
import MetaMaskAuth from './components/MetaMaskAuth';

function MyComponent() {
  return (
    <MetaMaskAuth>
      {({ isConnected, account, isAuthenticated, signIn, signOut }) => (
        <div>
          {!isConnected ? (
            <button onClick={signIn}>Connect Wallet</button>
          ) : (
            <div>
              <p>Connected: {account}</p>
              <p>Status: {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}</p>
              <button onClick={signOut}>Disconnect</button>
            </div>
          )}
        </div>
      )}
    </MetaMaskAuth>
  );
}
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| `onAuthChange` | `(authState: AuthState) => void` | Called when auth state changes |
| `onSignIn` | `(account: string) => void` | Called when user signs in |
| `onSignOut` | `() => void` | Called when user signs out |
| `children` | `(props) => ReactNode` | Render prop for custom UI |

## AuthState Interface

```typescript
interface AuthState {
  isConnected: boolean;    // Wallet connected
  account: string | null;  // Wallet address
  isConnecting: boolean;   // Currently connecting
  isAuthenticated: boolean; // Message signed and verified
}
```

## Render Props

When using the `children` render prop, you get access to:

- `isConnected`: boolean
- `account`: string | null
- `isAuthenticated`: boolean
- `signIn`: () => Promise<void>
- `signOut`: () => void

## Example Integration

```tsx
// In your main page
import MetaMaskAuth from '../components/MetaMaskAuth';

export default function Home() {
  const handleAuthChange = (authState) => {
    // Handle auth state changes
    if (authState.isAuthenticated) {
      // User is fully authenticated, show protected content
    }
  };

  return (
    <div>
      <h1>My App</h1>
      <MetaMaskAuth 
        onAuthChange={handleAuthChange}
        onSignIn={(account) => console.log('Welcome!', account)}
        onSignOut={() => console.log('Goodbye!')}
      />
    </div>
  );
}
```

## Authentication Flow

1. **Connect**: User clicks "Connect MetaMask" → MetaMask popup → User approves
2. **Authenticate**: User clicks "Authenticate" → Sign message popup → User signs
3. **Verified**: Message signature is verified → User is authenticated
4. **Persistent**: Connection persists across page refreshes

## Security Features

- **Message Signing**: Uses random nonces for each authentication
- **Signature Verification**: Cryptographically verifies message signatures
- **Account Validation**: Ensures signed message matches connected account
- **Auto-disconnect**: Handles account changes and disconnections

## No Backend Required

The component works entirely on the frontend:
- No server needed for basic authentication
- Message signing and verification happens locally
- Can be extended with backend verification if needed

## Installation

Just copy the `MetaMaskAuth.tsx` component to your project. It only requires:
- React
- ethers.js (for Web3 interactions)

No additional setup or providers needed!
