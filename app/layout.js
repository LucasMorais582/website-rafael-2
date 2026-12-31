import './globals.css'
import { Playfair_Display, Inter } from 'next/font/google'
import { LanguageProvider } from '@/components/LanguageProvider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StickyCallButton from '@/components/StickyCallButton'
import { SITE_URL } from '@/lib/constants'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Figueroa Law Group | Business, Estate Planning, Real Estate & Immigration Law',
    template: '%s | Figueroa Law Group',
  },
  description: 'Bilingual law firm serving New York and New Jersey in business law, trusts and estate planning, and real estate, with nationwide immigration representation. Over 25 years of experience.',
  keywords: ['Business Lawyer NJ', 'Corporate Attorney New Jersey', 'Real Estate Attorney NJ', 'Immigration Attorney New Jersey', 'Immigration Lawyer NJ', 'Bankruptcy Attorney NJ', 'Estate Planning Lawyer NJ', 'Immigration Law Firm NY', 'Hoboken Immigration Lawyer', 'Figueroa Law Group'],
  authors: [{ name: 'Figueroa Law Group' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Figueroa Law Group',
    title: 'Figueroa Law Group | Business, Estate Planning, Real Estate & Immigration Law',
    description: 'Turning uncertainty into a clear way forward. Business, estate planning, real estate, and immigration law in New York and New Jersey.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Figueroa Law Group | Business, Estate Planning, Real Estate & Immigration Law',
    description: 'Turning uncertainty into a clear way forward. Business, estate planning, real estate, and immigration law in New York and New Jersey.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'Figueroa Law Group',
    alternateName: 'FLG',
    url: SITE_URL,
    telephone: '(201) 861-0500',
    email: 'info@flgus.com',
    foundingDate: '1999',
    description: 'Bilingual law firm with over 25 years of experience in corporate and business law, trusts and estate planning, real estate, and immigration.',
    areaServed: ['New Jersey', 'New York'],
    knowsLanguage: ['English', 'Spanish', 'Portuguese', 'French'],
    priceRange: '$$',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: '221 River Street, 9th Floor',
        addressLocality: 'Hoboken',
        addressRegion: 'NJ',
        postalCode: '07030',
        addressCountry: 'US',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: '50 Tice Blvd., Suite 340',
        addressLocality: 'Woodcliff Lake',
        addressRegion: 'NJ',
        postalCode: '07677',
        addressCountry: 'US',
      },
    ],
    founder: {
      '@type': 'Attorney',
      name: 'Rafael Figueroa, Esq.',
      jobTitle: 'Founder and President',
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'University of Pennsylvania' },
        { '@type': 'CollegeOrUniversity', name: 'Tulane University School of Law' },
      ],
    },
  }

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <StickyCallButton />
        </LanguageProvider>
      </body>
    </html>
  )
}
