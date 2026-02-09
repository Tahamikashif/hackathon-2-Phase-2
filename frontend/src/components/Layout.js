import Head from 'next/head';
import { useState } from 'react';
import Link from 'next/link';
import SignInModal from '../components/SignInModal';
import SignUpModal from '../components/SignUpModal';

export default function Layout({ children }) {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <>
      <Head>
        <title>NexusFlow - Modern SaaS Solution</title>
        <meta name="description" content="Transform your business with our powerful SaaS platform" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm">
          <div className="container flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
                <span className="text-white font-bold">NF</span>
              </div>
              <span className="text-xl font-bold text-gray-800">Nexus<span className="text-primary-600">Flow</span></span>
            </div>

            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-primary-600">Home</Link>
              <Link href="#features" className="text-gray-600 hover:text-primary-600">Features</Link>
              <Link href="#pricing" className="text-gray-600 hover:text-primary-600">Pricing</Link>
              <Link href="#testimonials" className="text-gray-600 hover:text-primary-600">Testimonials</Link>
              <Link href="#contact" className="text-gray-600 hover:text-primary-600">Contact</Link>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowSignIn(true)}
                className="btn btn-outline"
              >
                Sign In
              </button>
              <button 
                onClick={() => setShowSignUp(true)}
                className="btn btn-primary hidden md:block"
              >
                Sign Up
              </button>
              <button 
                onClick={() => setShowSignUp(true)}
                className="btn btn-primary md:hidden"
              >
                Get Started
              </button>
            </div>
          </div>
        </nav>

        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-white border-t mt-12 py-8">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">NF</span>
                  </div>
                  <span className="text-lg font-bold text-gray-800">Nexus<span className="text-primary-600">Flow</span></span>
                </div>
                <p className="text-gray-600 text-sm">
                  Transforming businesses with innovative SaaS solutions since 2020.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-4">Product</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Features</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Pricing</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Integrations</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Roadmap</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-4">Resources</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Blog</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Documentation</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Guides</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Support</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">About Us</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Careers</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Contact</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Partners</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t mt-8 pt-6 text-center text-gray-500 text-sm">
              <p>&copy; 2026 NexusFlow. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
      <SignUpModal isOpen={showSignUp} onClose={() => setShowSignUp(false)} />
    </>
  );
}