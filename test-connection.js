// test-connection.js
// Script to test the connection between frontend and backend

console.log('Testing connection to backend...');

async function testConnection() {
  try {
    const response = await fetch('http://localhost:8000/api/auth/login', {
      method: 'OPTIONS', // CORS preflight request
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'http://localhost:3000'
      }
    });
    
    console.log('CORS preflight response:', response.status);
    
    // Test actual login request with dummy data
    const loginResponse = await fetch('http://localhost:8000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        email: 'test@test.com', 
        password: 'test' 
      })
    });
    
    console.log('Login response status:', loginResponse.status);
    const data = await loginResponse.json();
    console.log('Login response data:', data);
    
    if (loginResponse.ok) {
      console.log('✅ Connection successful!');
    } else {
      console.log('⚠️ Backend responded with error:', data.detail || data.error);
    }
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('This could be due to:');
    console.log('- Backend server not running');
    console.log('- Network connectivity issues');
    console.log('- CORS policy blocking the request');
    console.log('- Firewall blocking the connection');
  }
}

testConnection();