const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock verification endpoint
app.post('/api/verify', (req, res) => {
  try {
    const { message, signature, address } = req.body;

    // Validate required fields
    if (!message || !signature || !address) {
      return res.status(400).json({
        verified: false,
        error: 'Missing required fields: message, signature, address'
      });
    }

    // Verify the signature
    let recoveredAddress;
    try {
      recoveredAddress = ethers.verifyMessage(message, signature);
    } catch (error) {
      return res.status(400).json({
        verified: false,
        error: 'Invalid signature format'
      });
    }

    // Check if the recovered address matches the provided address
    const isVerified = recoveredAddress.toLowerCase() === address.toLowerCase();

    console.log('Verification attempt:', {
      message,
      providedAddress: address,
      recoveredAddress,
      verified: isVerified
    });

    res.json({
      verified: isVerified,
      recoveredAddress: recoveredAddress,
      message: isVerified ? 'Signature verified successfully' : 'Signature verification failed'
    });

  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({
      verified: false,
      error: 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Verify endpoint: http://localhost:${PORT}/api/verify`);
});
