'use client';

import { useState } from 'react';
import AuthModal from '../../src/components/AuthModal';

export default function ModalDemoPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');

  const openModal = (mode = 'signin') => {
    setAuthMode(mode);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const toggleMode = () => {
    setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Real-World Authentication</h1>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
          Experience our modal authentication system that appears as a small popup overlay on your page.
          Perfect for seamless user experiences without navigation away from your current context.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <button
            onClick={() => openModal('signin')}
            className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
          >
            Open Sign In Modal
          </button>
          
          <button
            onClick={() => openModal('signup')}
            className="px-6 py-3 bg-purple-600 text-white font-medium rounded-lg shadow-md hover:bg-purple-700 transition duration-300"
          >
            Open Sign Up Modal
          </button>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Modal Authentication Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Non-Disruptive</h3>
              <p className="text-gray-600 text-sm">Users stay on the same page without losing context</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Focused Flow</h3>
              <p className="text-gray-600 text-sm">Reduced distractions for faster conversion</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Modern UX</h3>
              <p className="text-gray-600 text-sm">Contemporary design pattern for SaaS applications</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Modal Component */}
      <AuthModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        mode={authMode}
        onToggleMode={toggleMode}
      />
    </div>
  );
}