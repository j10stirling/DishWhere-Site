import type { Metadata } from 'next'
import { DM_Sans, Philosopher } from 'next/font/google'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const philosopher = Philosopher({
  subsets: ['latin'],
  weight: '700',
  style: ['italic'],
  variable: '--font-philosopher',
  display: 'swap',
})

export const metadata: Metadata = {
  icons: { icon: '/logo_cropped.png' },
  title: 'DishWhere — Find restaurants by the dish',
  description: 'Discover restaurants by the dish. Rate what you actually ate. See where your friends are eating.',
  metadataBase: new URL('https://dishwhere.app'),
  openGraph: {
    title: 'DishWhere — Find restaurants by the dish',
    description: 'Discover restaurants by the dish. Rate what you actually ate. See where your friends are eating.',
    url: 'https://dishwhere.app',
    siteName: 'DishWhere',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DishWhere — Find restaurants by the dish',
    description: 'Discover restaurants by the dish. Rate what you actually ate.',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'DishWhere',
  operatingSystem: 'Android, iOS',
  applicationCategory: 'FoodApplication',
  description: 'Discover restaurants by the dish. Rate what you actually ate. See where your friends are eating.',
  url: 'https://dishwhere.app',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  author: {
    '@type': 'Organization',
    name: 'DishWhere',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${philosopher.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#f9f6f2] text-gray-900">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  )
}
