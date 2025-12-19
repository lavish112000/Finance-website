import { generateMetadata as generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'About Us - Finance Media Platform',
  description:
    'Learn about India\'s premier finance and market news platform. Our mission is to deliver accurate, timely, and insightful financial journalism.',
})

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-finance-primary to-finance-dark text-white py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-white/90">
            India's trusted source for financial news and market intelligence
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <h2>Our Mission</h2>
          <p>
            Finance Media Platform is committed to delivering accurate, timely,
            and insightful financial journalism to our readers. We believe that
            informed citizens make better financial decisions, and it's our
            responsibility to provide the information they need.
          </p>

          <h2>Editorial Standards</h2>
          <p>
            Our editorial team follows the highest standards of journalistic
            integrity:
          </p>
          <ul>
            <li>Fact-checking all information before publication</li>
            <li>Maintaining editorial independence</li>
            <li>Disclosing potential conflicts of interest</li>
            <li>Correcting errors promptly and transparently</li>
            <li>Adhering to regulatory guidelines (RBI, SEBI)</li>
          </ul>

          <h2>What We Cover</h2>
          <p>
            Our coverage spans the entire spectrum of financial news and
            analysis:
          </p>
          <ul>
            <li>
              <strong>Markets:</strong> Stock market analysis, BSE, NSE, equity
              research
            </li>
            <li>
              <strong>Economy:</strong> GDP, inflation, macroeconomic trends
            </li>
            <li>
              <strong>RBI & Policy:</strong> Monetary policy, banking
              regulations
            </li>
            <li>
              <strong>Fintech:</strong> Digital payments, fintech innovation
            </li>
            <li>
              <strong>Personal Finance:</strong> Investment advice, tax
              planning
            </li>
          </ul>

          <h2>Our Team</h2>
          <p>
            Our editorial team comprises experienced financial journalists,
            market analysts, and regulatory experts with decades of combined
            experience in financial media.
          </p>

          <h2>Contact Us</h2>
          <p>
            <strong>Editorial:</strong> editorial@yourdomain.com
            <br />
            <strong>Advertising:</strong> advertising@yourdomain.com
            <br />
            <strong>General Inquiries:</strong> info@yourdomain.com
          </p>
        </div>
      </div>
    </div>
  )
}
