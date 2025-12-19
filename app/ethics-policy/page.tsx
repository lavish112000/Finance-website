import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ethics Policy | Finance Platform',
  description: 'Our code of ethics, conflict of interest policies, and standards of conduct.',
};

export default function EthicsPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Ethics Policy</h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8">
          Trust is our most valuable asset. We adhere to the highest standards of journalistic ethics and integrity.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">1. Conflicts of Interest</h2>
          <p>
            Our journalists and editors must disclose any potential conflicts of interest. They are prohibited from 
            covering companies or industries where they have a significant financial interest or personal relationship 
            that could compromise their objectivity.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">2. Financial Trading Policy</h2>
          <p>
            To prevent insider trading and front-running:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Staff members are prohibited from trading in securities of companies they are actively covering.</li>
            <li>Staff cannot act on non-public information obtained during their reporting duties.</li>
            <li>We strictly adhere to SEBI regulations regarding investment advice and research analysis.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">3. Gifts and Favors</h2>
          <p>
            We do not accept gifts, payments, travel, or special treatment from sources, companies, or advertisers 
            that could influence our coverage. Any exceptions (e.g., review units for tech products) are disclosed 
            to readers.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">4. Fairness and Right of Reply</h2>
          <p>
            We are committed to fairness. If our reporting includes criticism or allegations against an individual 
            or organization, we make a reasonable effort to contact them and provide an opportunity to respond 
            before publication.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">5. Privacy and Data Protection</h2>
          <p>
            We respect the privacy of our sources and our readers. We adhere to data protection laws and best practices. 
            We do not sell user data to third parties.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">6. Hate Speech and Discrimination</h2>
          <p>
            We have a zero-tolerance policy for hate speech, discrimination, or harassment in our content and our 
            workplace. We strive to represent diverse voices and perspectives in our coverage.
          </p>
        </section>
      </div>
    </div>
  );
}
