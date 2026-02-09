// auth/auth-provider.js
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { mockApi } from './services/mockApi';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on initial load
    const token = localStorage.getItem('auth-token');
    if (token) {
      // In a real implementation, we would validate the token with the backend
      // For now, we'll just simulate retrieving user info
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Try to call the real backend API first
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('auth-token', data.access_token);

        // Store user info
        const userData = { id: data.user?.id || '1', email };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.detail || error.error };
      }
    } catch (error) {
      // If real backend is not available, use mock API
      try {
        const data = await mockApi.login({ email, password });
        localStorage.setItem('auth-token', data.access_token);

        // Store user info
        const userData = { id: data.user?.id || '1', email };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      } catch (mockError) {
        return { success: false, error: mockError.message || 'Login failed' };
      }
    }
  };

  const register = async (email, password) => {
    try {
      // Try to call the real backend API first
      const response = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('auth-token', data.access_token);

        // Store user info
        const userData = { id: data.user?.id || '1', email };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      } else {
        const error = await response.json();
        return { success: false, error: error.detail || error.error };
      }
    } catch (error) {
      // If real backend is not available, use mock API
      try {
        const data = await mockApi.register({ email, password });
        localStorage.setItem('auth-token', data.access_token);

        // Store user info
        const userData = { id: data.user?.id || '1', email };
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        return { success: true };
      } catch (mockError) {
        return { success: false, error: mockError.message || 'Registration failed' };
      }
    }
  };

  const logout = () => {
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}