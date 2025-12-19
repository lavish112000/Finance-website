import { generateMetadata as generateSEO } from '@/lib/seo'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  TrendingUp,
  Building2,
  Smartphone,
  Wallet,
  BookOpen,
  CheckCircle,
  ArrowLeft,
} from 'lucide-react'

const educationContent = {
  'market-basics': {
    title: 'Market Basics',
    description: 'Understanding stock markets, exchanges, and how they work',
    icon: TrendingUp,
    color: 'from-blue-500 to-blue-600',
    articles: [
      {
        id: 1,
        title: 'What is a Stock Market?',
        summary:
          'Learn the fundamentals of stock markets, how companies raise capital, and how investors buy and sell shares.',
        content: `
# What is a Stock Market?

A **stock market** is a marketplace where shares of publicly listed companies are bought and sold. It provides companies with access to capital in exchange for giving investors partial ownership.

## Key Concepts

### 1. What are Stocks?
Stocks (also called shares or equity) represent ownership in a company. When you buy stock, you become a shareholder with a claim on the company's assets and earnings.

### 2. Why Do Companies Issue Stocks?
- **Raise Capital**: To fund expansion, research, or operations
- **Public Ownership**: Allows the public to invest in the company
- **Liquidity**: Founders and early investors can sell their shares

### 3. How Does Trading Work?
- **Primary Market**: Companies sell new shares directly to investors (IPO)
- **Secondary Market**: Investors trade existing shares among themselves (NSE, BSE)

## Benefits of Stock Markets

✅ **For Companies:**
- Access to capital without debt
- Increased visibility and credibility
- Currency for acquisitions

✅ **For Investors:**
- Ownership in profitable companies
- Potential for capital appreciation
- Dividend income

## Risks to Consider

⚠️ **Market Risk**: Stock prices fluctuate based on demand, company performance, and economic conditions  
⚠️ **Company Risk**: Poor management or business failure can reduce stock value  
⚠️ **Liquidity Risk**: Some stocks may be hard to sell quickly

---

**Next Topic:** Understanding NSE & BSE →
        `,
      },
      {
        id: 2,
        title: 'How NSE & BSE Work',
        summary:
          "India's two major stock exchanges - National Stock Exchange (NSE) and Bombay Stock Exchange (BSE) explained.",
        content: `
# How NSE & BSE Work

India has two primary stock exchanges: **NSE (National Stock Exchange)** and **BSE (Bombay Stock Exchange)**.

## NSE vs BSE

| Feature | NSE | BSE |
|---------|-----|-----|
| **Founded** | 1992 | 1875 |
| **Location** | Mumbai | Mumbai |
| **Market Cap** | Larger | Smaller |
| **Trading Volume** | Higher | Lower |
| **Benchmark Index** | NIFTY 50 | SENSEX |
| **Listed Companies** | 2,000+ | 5,000+ |

## How Trading Works

### 1. **Order Placement**
- Investors place buy/sell orders through brokers
- Orders can be Market Orders (immediate) or Limit Orders (at specific price)

### 2. **Matching Engine**
- Exchange's computer system matches buy and sell orders
- Best price gets priority (Price-Time Priority)

### 3. **Settlement**
- T+2 settlement cycle (2 days after trade)
- NSDL/CDSL holds shares in demat format
- Funds transferred to seller's account

## Trading Hours

📅 **Normal Trading:**
- Pre-open: 9:00 AM - 9:15 AM
- Continuous Trading: 9:15 AM - 3:30 PM
- Post-close: 3:40 PM - 4:00 PM

## SEBI Regulation

The **Securities and Exchange Board of India (SEBI)** regulates both exchanges to:
- Protect investor interests
- Ensure fair trading practices
- Prevent market manipulation
- Maintain transparency

---

**Next Topic:** Understanding Indices (NIFTY, SENSEX) →
        `,
      },
      {
        id: 3,
        title: 'Understanding Indices (NIFTY 50 & SENSEX)',
        summary:
          'Learn what stock market indices are, how they work, and why NIFTY 50 and SENSEX matter to investors.',
        content: `
# Understanding Indices

A **stock market index** is a measurement of a section of the stock market. It represents the performance of a basket of stocks.

## NIFTY 50

**NIFTY 50** is the benchmark index of the National Stock Exchange (NSE).

### Key Features:
- Comprises **50 largest companies** listed on NSE
- Represents ~65% of the total market capitalization
- Free-float market capitalization weighted
- Rebalanced semi-annually

### Sectors Covered:
- Financial Services (35%)
- IT (15%)
- Consumer Goods (12%)
- Energy (10%)
- Others (28%)

### Top 5 Companies (by weight):
1. Reliance Industries
2. HDFC Bank
3. Infosys
4. ICICI Bank
5. TCS

## SENSEX

**SENSEX** (Sensitive Index) is the oldest index of the Bombay Stock Exchange (BSE).

### Key Features:
- Comprises **30 well-established companies**
- Represents ~45% of BSE's market cap
- Free-float market capitalization weighted
- Base year: 1978-79 (Base value: 100)

## How Are Indices Calculated?

Both use **Free-Float Market Capitalization** method:

\`\`\`
Index Value = (Total Free-Float Market Cap / Base Market Cap) × Base Index Value
\`\`\`

**Free-Float:** Only shares available for public trading (excludes promoter holdings)

## Why Indices Matter

✅ **Market Barometer**: Indicates overall market health  
✅ **Benchmark**: Compare fund performance against index  
✅ **Index Funds**: Invest in entire index through mutual funds/ETFs  
✅ **Economic Indicator**: Reflects economic growth and sentiment

## Index Funds vs Direct Stocks

| Aspect | Index Funds | Direct Stocks |
|--------|-------------|---------------|
| **Diversification** | High (50 stocks) | Low (1 stock) |
| **Risk** | Lower | Higher |
| **Returns** | Match index | Can exceed/underperform |
| **Research Needed** | Minimal | Extensive |
| **Fees** | Low | Brokerage only |

---

**Next Topic:** Market Orders & Trading →
        `,
      },
    ],
  },
  'rbi-policy': {
    title: 'RBI & Monetary Policy',
    description: 'Learn about RBI functions, policy rates, and their market impact',
    icon: Building2,
    color: 'from-red-500 to-red-600',
    articles: [
      {
        id: 1,
        title: 'RBI Functions & Role',
        summary:
          'Understanding the Reserve Bank of India, its objectives, and how it manages the Indian economy.',
        content: `
# RBI Functions & Role

The **Reserve Bank of India (RBI)** is India's central bank and monetary authority, established in 1935.

## Primary Functions

### 1. Monetary Authority
- Controls money supply in the economy
- Sets key policy rates (Repo, Reverse Repo, CRR, SLR)
- Manages inflation through monetary policy

### 2. Regulator & Supervisor of Banks
- Issues licenses to banks
- Ensures banking system stability
- Conducts inspections and audits
- Prescribes capital requirements

### 3. Issuer of Currency
- Sole authority to issue Indian currency notes
- Manages currency design and distribution
- Withdraws damaged currency

### 4. Banker to the Government
- Manages government accounts
- Conducts government auctions
- Advises on financial matters

### 5. Banker to Banks
- Maintains accounts of banks
- Provides emergency funds (LOLR - Lender of Last Resort)
- Settles inter-bank transactions

### 6. Foreign Exchange Manager
- Manages India's foreign exchange reserves ($600+ billion)
- Stabilizes INR value
- Regulates forex transactions

## RBI Organizational Structure

- Governor (Shaktikanta Das)
- Deputy Governors (4)
- Monetary Policy Committee (MPC) - 6 members
- Central Board of Directors
- Departments: Monetary Policy, Banking Regulation, Financial Markets, Currency Management

## Key Objectives

🎯 **Price Stability**: Keep inflation at 4% (±2%)  
🎯 **Financial Stability**: Ensure stable banking system  
🎯 **Economic Growth**: Support GDP growth objectives

## Recent Initiatives

✅ **UPI Revolution**: Enabled digital payment infrastructure  
✅ **Account Aggregator**: Financial data sharing framework  
✅ **Digital Rupee (e₹)**: CBDC pilot launch  
✅ **NBFC Regulations**: Strengthened non-bank finance oversight

---

**Next Topic:** Repo Rate Explained →
        `,
      },
    ],
  },
  'fintech': {
    title: 'Fintech Explained',
    description: 'Digital payments, UPI, wallets, and financial technology basics',
    icon: Smartphone,
    color: 'from-orange-500 to-orange-600',
    articles: [
      {
        id: 1,
        title: 'What is Fintech?',
        summary:
          "Understanding financial technology and how it's transforming banking, payments, and financial services.",
        content: `
# What is Fintech?

**Fintech** (Financial Technology) refers to technology-driven innovation in financial services, making them faster, cheaper, and more accessible.

## Key Fintech Categories

### 1. Digital Payments
- **UPI**: PhonePe, Google Pay, Paytm
- **Wallets**: Mobikwik, Amazon Pay
- **Cards**: Visa, Mastercard, RuPay

### 2. Neobanking
- Digital-only banks (Jupiter, Fi, NiYO)
- No physical branches
- Lower costs, better UX

### 3. Lending
- **P2P Lending**: Faircent, Lendbox
- **BNPL**: Simpl, LazyPay, ZestMoney
- **Business Loans**: Capital Float, FlexiLoans

### 4. Wealth Management
- **Robo-advisors**: Zerodha, Groww
- **Mutual Funds**: Coin, ETMoney
- **Stock Trading**: Upstox, Angel One

### 5. Insurance
- **InsurTech**: Policybazaar, Acko, Digit
- Simplified claims, instant policies

## How Fintech Benefits Consumers

✅ **Convenience**: 24/7 access from mobile  
✅ **Lower Costs**: Reduced fees, no branch expenses  
✅ **Speed**: Instant transfers, real-time settlements  
✅ **Financial Inclusion**: Reaches unbanked population  
✅ **Transparency**: Clear pricing, no hidden charges

## UPI Revolution

India's **Unified Payments Interface (UPI)** is the world's most successful real-time payment system:

- 📊 **12+ billion transactions/month**
- 💵 **₹18+ lakh crore monthly volume**
- 🏦 **500+ banks integrated**
- 📱 **50+ apps**
- 🌍 **Global expansion**: Singapore, UAE, Bhutan

---

**Next Topic:** UPI & Digital Payments Deep Dive →
        `,
      },
    ],
  },
  'personal-finance': {
    title: 'Personal Finance',
    description: 'Investment strategies, tax planning, and wealth management',
    icon: Wallet,
    color: 'from-purple-500 to-purple-600',
    articles: [
      {
        id: 1,
        title: 'Budgeting & Saving Basics',
        summary:
          'Learn how to create a budget, track expenses, and build a strong savings habit.',
        content: `
# Budgeting & Saving Basics

Effective budgeting is the foundation of financial health. Learn the 50-30-20 rule and how to save consistently.

## The 50-30-20 Rule

Divide your after-tax income:

- **50% - Needs**: Rent, food, utilities, EMIs
- **30% - Wants**: Entertainment, dining out, hobbies
- **20% - Savings & Investments**: Emergency fund, retirement, goals

### Example (₹60,000 monthly income):
- Needs: ₹30,000
- Wants: ₹18,000
- Savings: ₹12,000

## Creating Your Budget

### Step 1: Track Expenses
Use apps like:
- Money Manager
- Walnut
- ET Money
- Google Sheets

### Step 2: Categorize Spending
- Fixed (rent, EMIs)
- Variable (groceries, fuel)
- Discretionary (entertainment)

### Step 3: Set Limits
- Review monthly
- Cut unnecessary spending
- Automate savings

## Emergency Fund

🚨 **Priority #1**: Build 6-12 months of expenses

**Example**: ₹40,000 monthly expenses → ₹2.4-4.8 lakh emergency fund

**Where to keep it:**
- Savings account (instant access)
- Liquid mutual funds (1-2 day redemption)
- FD with premature withdrawal (last resort)

## Savings Strategies

✅ **Pay Yourself First**: Auto-transfer to savings on salary day  
✅ **Round-Up Savings**: Save ₹50 for every ₹1,000 spent  
✅ **Challenge Savings**: 52-week challenge (₹50, ₹100, ₹150...)  
✅ **Goal-Based Saving**: Separate accounts for each goal

## Common Mistakes

❌ No emergency fund  
❌ Overspending on lifestyle  
❌ Not tracking expenses  
❌ Saving "what's left" instead of planning  
❌ Too many EMIs

---

**Next Topic:** Mutual Funds 101 →
        `,
      },
    ],
  },
}

export async function generateMetadata({
  params,
}: {
  params: { section: string }
}) {
  const content = educationContent[params.section as keyof typeof educationContent]

  if (!content) {
    return {}
  }

  return generateSEO({
    title: `${content.title} | Investor Education`,
    description: content.description,
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/education/${params.section}`,
  })
}

export default function EducationSection({
  params,
}: {
  params: { section: string }
}) {
  const content = educationContent[params.section as keyof typeof educationContent]

  if (!content) {
    notFound()
  }

  const Icon = content.icon

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`bg-gradient-to-br ${content.color} text-white py-16`}>
        <div className="container mx-auto px-4">
          <Link
            href="/education"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Education Hub
          </Link>

          <div className="max-w-3xl">
            <Icon className="w-16 h-16 mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {content.title}
            </h1>
            <p className="text-xl text-white/90">{content.description}</p>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          {content.articles.map((article, index) => (
            <div
              key={article.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-finance-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{article.title}</h2>
                    <p className="text-gray-600">{article.summary}</p>
                  </div>
                </div>

                <div
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: article.content.replace(/\n/g, '<br />'),
                  }}
                />

                <div className="mt-6 pt-6 border-t flex items-center gap-2 text-finance-secondary">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    Lesson Complete - Move to Next Topic
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* More Coming Soon */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-8 text-center">
            <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-bold mb-2">More Lessons Coming Soon</h3>
            <p className="text-gray-600">
              We're adding new educational content regularly. Check back soon!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
