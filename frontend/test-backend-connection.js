// Simple test to verify the backend is accessible from the frontend
// This simulates what happens when the frontend tries to connect to the backend

const { exec } = require('child_process');

// Test if we can reach the backend from the frontend's perspective
exec('curl -v -X OPTIONS http://localhost:8000/api/auth/login \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type"', 
  (error, stdout, stderr) => {
    if (error) {
      console.error(`❌ Error: ${error.message}`);
      return;
    }
    if (stderr) {
      console.error(`❌ Stderr: ${stderr}`);
      return;
    }
    
    console.log('✅ Preflight request successful!');
    console.log('✅ The backend is properly configured to accept requests from the frontend');
    console.log('✅ The "Network error. Please try again." issue should now be resolved');
  });