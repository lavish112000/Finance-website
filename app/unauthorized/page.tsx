import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Unauthorized | Finance Platform',
  description: 'You do not have permission to access this page.',
  robots: 'noindex, nofollow',
};

export default function UnauthorizedPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="bg-red-50 dark:bg-red-900/20 p-8 rounded-2xl shadow-lg max-w-md w-full">
        <svg 
          className="w-20 h-20 mx-auto mb-6 text-red-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
          />
        </svg>
        
        <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Access Denied</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          You do not have permission to access this page. Please contact an administrator if you believe this is an error.
        </p>
        
        <Link 
          href="/"
          className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors mb-4"
        >
          Go to Homepage
        </Link>
        
        <Link href="/admin-login" className="block text-blue-600 hover:underline">
          Login with different account
        </Link>
      </div>
    </div>
  );
}
