# Testing Guide - Web3 Authentication

## Quick Setup & Test

### 1. Start Backend Server
```bash
cd mainquiz/backend
npm install
npm start
```
Backend will run on: http://localhost:3001

### 2. Start Frontend
```bash
cd mainquiz
npm run dev
```
Frontend will run on: http://localhost:3000

### 3. Test the Flow

1. **Open Browser**: Go to http://localhost:3000
2. **Install MetaMask**: Make sure MetaMask is installed in your browser
3. **Connect Wallet**: Click "Connect Wallet" button in the navbar
4. **Approve Connection**: Approve the connection in MetaMask popup
5. **Authenticate**: Click "Authenticate" button in the navbar
6. **Sign Message**: Sign the message in MetaMask popup
7. **Verify**: Check console logs and alert messages

### 4. Debug Information

Open browser console (F12) to see detailed logs:
- Connection process
- Message signing
- Backend communication
- Verification results

### 5. Expected Flow

1. **Connection**: MetaMask popup → Approve → Wallet address shows in navbar
2. **Authentication**: Click "Authenticate" → MetaMask popup → Sign message → Backend verification
3. **Success**: Alert shows "Authentication successful! ✅"

### 6. Troubleshooting

**If authentication fails:**
1. Check browser console for error messages
2. Verify backend is running on port 3001
3. Check MetaMask is unlocked and connected
4. Ensure you're signing the message when prompted

**Common Issues:**
- Backend not running → Check port 3001
- MetaMask not installed → Install MetaMask extension
- Network issues → Check CORS settings
- Signature errors → Check ethers.js version compatibility

### 7. Backend Endpoints

- **Health Check**: GET http://localhost:3001/api/health
- **Verify Signature**: POST http://localhost:3001/api/verify

### 8. Test Data

The backend will log all verification attempts with:
- Message content
- Provided address
- Recovered address
- Verification result

Check the backend console for detailed verification logs.
