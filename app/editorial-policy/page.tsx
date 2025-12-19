import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Editorial Policy | Finance Platform',
  description: 'Our commitment to accuracy, independence, and integrity in financial reporting.',
};

export default function EditorialPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Editorial Policy</h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8">
          Our mission is to provide accurate, unbiased, and actionable financial information to Indian investors. 
          We adhere to strict editorial standards to ensure trust and reliability.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">1. Accuracy and Fact-Checking</h2>
          <p>
            Every article undergoes a rigorous fact-checking process. We verify data from primary sources including 
            NSE, BSE, RBI, SEBI, and official company filings. Our editors review all content for factual accuracy 
            before publication.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">2. Independence and Integrity</h2>
          <p>
            Our editorial content is independent of our advertising and commercial partnerships. Advertisers do not 
            influence our coverage, ratings, or analysis. Sponsored content is clearly labeled as "Sponsored" or "Partner Content".
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">3. Sourcing</h2>
          <p>
            We prioritize on-the-record sourcing. When anonymous sources are used to protect the source's safety or 
            job security, we independently verify the information they provide. We clearly attribute data and quotes 
            to their original sources.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">4. AI Usage Policy</h2>
          <p>
            We use Artificial Intelligence (AI) as a tool to assist our journalists in data analysis, drafting, and 
            research. However, all AI-generated content is reviewed, fact-checked, and edited by human editors before 
            publication. We do not publish fully AI-generated articles without human oversight.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">5. Updates and Corrections</h2>
          <p>
            We are committed to correcting errors promptly. If a factual error is identified, we will update the 
            article and add a correction note at the bottom explaining the change. Significant updates to developing 
            stories will be noted.
          </p>
        </section>
      </div>
    </div>
  );
}
