import { generateMetadata as generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'Privacy Policy - Finance Media Platform',
  description:
    'Our privacy policy explains how we collect, use, and protect your personal information.',
})

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-finance-dark to-gray-900 text-white py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-white/90">
            Last updated: December 19, 2024
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <h2>1. Introduction</h2>
          <p>
            Finance Media Platform ("we," "our," or "us") respects your privacy
            and is committed to protecting your personal data. This privacy
            policy will inform you about how we look after your personal data
            and tell you about your privacy rights.
          </p>

          <h2>2. Data We Collect</h2>
          <p>We may collect and process the following data about you:</p>
          <ul>
            <li>
              <strong>Identity Data:</strong> Name, username, or similar
              identifier
            </li>
            <li>
              <strong>Contact Data:</strong> Email address and telephone numbers
            </li>
            <li>
              <strong>Technical Data:</strong> IP address, browser type,
              operating system
            </li>
            <li>
              <strong>Usage Data:</strong> Information about how you use our
              website
            </li>
          </ul>

          <h2>3. How We Use Your Data</h2>
          <p>We use your personal data to:</p>
          <ul>
            <li>Provide and maintain our service</li>
            <li>Notify you about changes to our service</li>
            <li>
              Allow you to participate in interactive features when you choose
              to
            </li>
            <li>Provide customer support</li>
            <li>Monitor the usage of our service</li>
            <li>Detect, prevent, and address technical issues</li>
          </ul>

          <h2>4. Cookies</h2>
          <p>
            We use cookies and similar tracking technologies to track activity
            on our service and hold certain information. You can instruct your
            browser to refuse all cookies or to indicate when a cookie is being
            sent.
          </p>

          <h2>5. Data Security</h2>
          <p>
            We have implemented appropriate security measures to prevent your
            personal data from being accidentally lost, used, or accessed in an
            unauthorized way.
          </p>

          <h2>6. Your Rights</h2>
          <p>Under data protection laws, you have rights including:</p>
          <ul>
            <li>Right to access your personal data</li>
            <li>Right to correct your personal data</li>
            <li>Right to erase your personal data</li>
            <li>Right to object to processing</li>
            <li>Right to data portability</li>
            <li>Right to withdraw consent</li>
          </ul>

          <h2>7. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at privacy@yourdomain.com
          </p>
        </div>
      </div>
    </div>
  )
}
