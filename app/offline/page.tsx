import { Metadata } from 'next'
import Link from 'next/link'
import OfflineReloadButton from '@/components/OfflineReloadButton'

export const metadata: Metadata = {
  title: 'Offline | Finance Platform',
  description: 'You are currently offline. Please check your internet connection.',
}

export default function OfflinePage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-2xl shadow-lg max-w-md w-full">
        <svg 
          className="w-20 h-20 mx-auto mb-6 text-gray-400" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" 
          />
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M12 12l4 4m0-4l-4 4" 
          />
        </svg>
        
        <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">You are Offline</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          It seems you've lost your internet connection. Please check your network settings and try again.
        </p>
        
        <OfflineReloadButton className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors mb-4">
          Try Again
        </OfflineReloadButton>
        
        <Link href="/" className="block text-blue-600 hover:underline">
          Go to Homepage
        </Link>
      </div>
    </div>
  )
}
