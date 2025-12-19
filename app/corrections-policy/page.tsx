import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corrections Policy | Finance Platform',
  description: 'Our policy on handling errors, updates, and corrections in our reporting.',
};

export default function CorrectionsPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Corrections Policy</h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8">
          We strive for accuracy in all our reporting. When we make a mistake, we correct it promptly and transparently.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Reporting Errors</h2>
          <p>
            If you believe you have found an error in one of our articles, please email us at 
            <a href="mailto:corrections@financeplatform.com" className="text-blue-600 hover:underline mx-1">corrections@financeplatform.com</a> 
            with the article link and details of the error. We review all correction requests.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Types of Corrections</h2>
          
          <h3 className="text-xl font-semibold mb-2">Factual Errors</h3>
          <p className="mb-4">
            If an article contains a factual error (e.g., wrong number, name, or date), we will correct the text and 
            add a "Correction" note at the bottom of the article explaining what was changed and when.
          </p>

          <h3 className="text-xl font-semibold mb-2">Clarifications</h3>
          <p className="mb-4">
            If a statement is factually correct but misleading or unclear, we may rewrite the text for clarity and 
            add a "Clarification" note to explain the update.
          </p>

          <h3 className="text-xl font-semibold mb-2">Editor's Notes</h3>
          <p className="mb-4">
            For significant issues that affect the premise of a story or require a more detailed explanation, we may 
            add an "Editor's Note" at the top of the article.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Social Media</h2>
          <p>
            If we have shared incorrect information on social media platforms, we will delete the incorrect post (if possible) 
            and publish a new post with the correct information and an acknowledgment of the error.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Retractions</h2>
          <p>
            In rare cases where an article is found to be fundamentally flawed or violates our ethical standards, we may 
            retract the story. The original URL will remain, but the content will be replaced with a retraction statement 
            explaining why the article was removed.
          </p>
        </section>
      </div>
    </div>
  );
}
