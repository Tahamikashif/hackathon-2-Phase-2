// Start the Next.js frontend application
const { spawn } = require('child_process');
const path = require('path');

console.log('Starting the frontend application...');
console.log('Make sure you have installed dependencies with: npm install');

const frontendDir = path.join(__dirname, 'frontend');

// Spawn the Next.js development server
const devServer = spawn('npx', ['next', 'dev'], {
  cwd: frontendDir,
  stdio: 'inherit',
  shell: true
});

devServer.on('close', (code) => {
  console.log(`Frontend application exited with code ${code}`);
});

devServer.on('error', (err) => {
  console.error('Failed to start frontend application:', err.message);
  console.log('Make sure you have Node.js and npm installed');
  console.log('Also run "npm install" in the frontend directory first');
});