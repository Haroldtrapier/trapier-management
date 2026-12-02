import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import MorganChatWidget from '@/components/MorganChatWidget'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Trapier Management LLC - AI Transformation for Traditional Industries',
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: 'Trapier Management LLC - AI Transformation & GovCon Intelligence',
    description: SITE.description,
    url: SITE.url,
  },
  twitter: { card: 'summary_large_image' },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  description: SITE.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Charlotte', addressRegion: 'NC', addressCountry: 'US' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <GoogleAnalytics />
        <Navigation />
        {children}
        <Footer />
        <MorganChatWidget />
      </body>
    </html>
  )
}
