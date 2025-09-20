// Simple test script to verify backend is working
const fetch = require('node-fetch');

async function testBackend() {
  try {
    console.log('Testing backend health endpoint...');
    const healthResponse = await fetch('http://localhost:3001/api/health');
    const healthData = await healthResponse.json();
    console.log('Health check:', healthData);

    console.log('\nTesting verification endpoint...');
    const verifyResponse = await fetch('http://localhost:3001/api/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'test message',
        signature: '0x1234567890abcdef',
        address: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6'
      }),
    });

    const verifyData = await verifyResponse.json();
    console.log('Verification test:', verifyData);
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testBackend();
