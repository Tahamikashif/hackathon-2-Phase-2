'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthUI from '../../src/components/AuthUI';

// Helper function to make API calls with retry mechanism
const makeApiCallWithRetry = async (url, options, retries = 3, delay = 1000) => {
  for (let i = 0; i <= retries; i++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
      
      const response = await fetch(url, {
        ...options,
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);

      // If the request was successful, return the response
      if (response.ok) {
        return response;
      }

      // If the error is not a network error, don't retry
      if (response.status >= 400 && response.status < 500) {
        return response;
      }

      // If this was the last attempt, throw the error
      if (i === retries) {
        return response;
      }
    } catch (error) {
      // If this was the last attempt, throw the error
      if (i === retries) {
        throw error;
      }

      // Log the error and wait before retrying
      console.warn(`Attempt ${i + 1} failed:`, error.message);
      console.log(`Retrying in ${delay}ms...`);
      
      // Wait for the specified delay before retrying
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

export default function SigninPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignIn = async (formData) => {
    setLoading(true);
    setError('');

    try {
      const response = await makeApiCallWithRetry(
        'http://127.0.0.1:8000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: formData.email, password: formData.password }),
        },
        3, // retries
        1000 // delay in ms
      );

      const data = await response.json();

      if (response.ok) {
        // Store the token and redirect to tasks page
        localStorage.setItem('auth-token', data.access_token);
        localStorage.setItem('user', JSON.stringify({ email: formData.email }));
        router.push('/tasks');
      } else {
        setError(data.detail || data.error || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      
      // Check if it's a network error
      if (err instanceof TypeError && err.message.includes('fetch')) {
        setError('Network error. Please check your connection and try again.');
      } else if (err.name === 'AbortError') {
        setError('Request timed out. Please try again.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    // Handle social login
    console.log(`Logging in with ${provider}`);
  };

  const handleToggleMode = () => {
    router.push('/signup');
  };

  return (
    <AuthUI
      mode="signin"
      onSubmit={handleSignIn}
      loading={loading}
      error={error}
      onSocialLogin={handleSocialLogin}
      onToggleMode={handleToggleMode}
    />
  );
}