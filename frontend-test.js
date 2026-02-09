// frontend-test.js
// Test script to simulate frontend connection to backend

// Simulating the same fetch call that would happen in the browser
const testData = {
  email: 'test@test.com',
  password: 'test'
};

console.log('Testing connection from frontend perspective...');
console.log('Attempting to connect to: http://127.0.0.1:8000/api/auth/login');

// Using a timeout to simulate the fetch operation
setTimeout(async () => {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    console.log('Response Status:', response.status);
    const data = await response.json();
    console.log('Response Data:', data);

    if (response.ok) {
      console.log('✅ Login successful!');
      console.log('Token received (first 20 chars):', data.access_token.substring(0, 20) + '...');
    } else {
      console.log('⚠️ Login failed with message:', data.detail || data.error);
    }
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('Possible causes:');
    console.log('- Backend server not running on http://127.0.0.1:8000');
    console.log('- Network connectivity issues');
    console.log('- CORS policy blocking the request');
    console.log('- Firewall blocking the connection');
  }
}, 100); // Small delay to simulate async operation