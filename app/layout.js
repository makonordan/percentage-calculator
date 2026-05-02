import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: {
    default: 'Percentage Calculator — Free Online Percent Tools',
    template: '%s | PercentCalc - Free Percentage Calculators',
  },
  description:
    'Free online percentage calculators: percent of a number, percentage change, discount, tip, tax, margin, grade, ratio, and more. Fast, accurate, no sign-up.',
  keywords: [
    'percentage calculator',
    'percent calculator',
    'discount calculator',
    'tip calculator',
    'tax calculator',
    'grade calculator',
    'profit margin calculator',
    'ratio calculator',
    'percentage change calculator',
    'percentage difference calculator',
  ],
  authors: [{ name: 'PercentCalc' }],
  metadataBase: new URL('https://percentcalc.com'),
  openGraph: {
    type: 'website',
    siteName: 'PercentCalc',
    title: 'Percentage Calculator — Free Online Percent Tools',
    description:
      'Free online percentage calculators for everyday math. No sign-up required.',
  },
  twitter: {
    card: 'summary',
    title: 'PercentCalc — Free Percentage Calculators',
    description: 'Free online percent calculators for everyday math. No sign-up required.',
  },
  robots: { index: true, follow: true },
}

const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PercentCalc',
  url: 'https://percentcalc.com',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'All',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  description:
    'Free online percentage calculators covering 12 tools including discount, tip, tax, margin, grade, ratio, and more.',
  featureList: [
    'What is X% of Y?',
    'X is what percent of Y?',
    'Percentage Change Calculator',
    'Percentage Increase / Decrease Calculator',
    'Percentage Difference Calculator',
    'Discount Calculator',
    'Tip Calculator',
    'Tax Calculator',
    'Profit Margin Calculator',
    'Grade Calculator',
    'Ratio to Percentage Calculator',
    'Percentage Decrease Calculator',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        {/* AdSense — replace ca-pub-XXXXXXXXXXXXXXXX with your publisher ID */}
        {/* <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        /> */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
