import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer | Finance Platform',
  description: 'Important legal disclaimers regarding financial information and investment advice.',
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Disclaimer</h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-6 mb-8">
          <p className="font-bold text-yellow-800 dark:text-yellow-200 m-0">
            IMPORTANT: This website is for informational purposes only.
          </p>
        </div>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">No Investment Advice</h2>
          <p>
            The content provided on this platform, including news, analysis, market data, and educational materials, 
            is for informational and educational purposes only. It does not constitute financial, investment, legal, 
            or tax advice.
          </p>
          <p>
            We are a media platform, not a SEBI-registered investment advisor. You should not make any financial 
            decisions based solely on the information provided here.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Consult a Professional</h2>
          <p>
            We strongly recommend that you consult with a SEBI-registered investment advisor or a qualified financial 
            planner before making any investment decisions. Financial markets are volatile and involve risk, including 
            the potential loss of principal.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Market Data</h2>
          <p>
            Market data (stock prices, indices, currency rates) provided on this site may be delayed as per exchange 
            rules. We do not guarantee the accuracy, completeness, or timeliness of this data. We are not liable for 
            any errors or delays in the content or for any actions taken in reliance thereon.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Third-Party Links</h2>
          <p>
            This website may contain links to third-party websites or services that are not owned or controlled by us. 
            We have no control over, and assume no responsibility for, the content, privacy policies, or practices of 
            any third-party websites or services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
          <p>
            In no event shall we be liable for any indirect, incidental, special, consequential or punitive damages, 
            including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting 
            from your access to or use of or inability to access or use the service.
          </p>
        </section>
      </div>
    </div>
  );
}
