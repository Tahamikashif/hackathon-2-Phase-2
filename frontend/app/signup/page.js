'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthUI from '../../src/components/AuthUI';

export default function SignupPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (formData) => {
    setLoading(true);
    setError('');

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email: formData.email, 
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store the token and redirect to tasks page
        localStorage.setItem('auth-token', data.access_token);
                localStorage.setItem('user', JSON.stringify({
                  email: formData.email,
                  firstName: data.first_name,
                  lastName: data.last_name
                }));        router.push('/tasks');
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    // Handle social login
    console.log(`Signing up with ${provider}`);
  };

  const handleToggleMode = () => {
    router.push('/signin');
  };

  return (
    <AuthUI 
      mode="signup"
      onSubmit={handleSignUp}
      loading={loading}
      error={error}
      onSocialLogin={handleSocialLogin}
      onToggleMode={handleToggleMode}
    />
  );
}