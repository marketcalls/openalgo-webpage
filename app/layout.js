import { Manrope, IBM_Plex_Mono } from 'next/font/google'
import { Navbar } from '@/components/navbar.jsx'
import { Footer } from '@/components/footer.jsx'
import { LanguageProvider } from '@/components/i18n/LanguageProvider'
import { defaultMetadata } from './metadata'
import './globals.css'

// Self-host the fonts via next/font. This removes the render-blocking request to
// fonts.googleapis.com and emits size-adjust fallback metrics, which fixes the
// font-swap layout shift (CLS).
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const ibmPlexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-ibm-mono', display: 'swap' })

export const metadata = {
  ...defaultMetadata,
  icons: {
    icon: '/assets/images/favicon.ico',
    apple: '/assets/images/apple-touch-icon.png',
    shortcut: '/assets/images/favicon.ico',
  }
}

// Structured data for search engines: who publishes the site and what OpenAlgo is.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://openalgo.in/#organization',
      name: 'OpenAlgo',
      url: 'https://openalgo.in',
      logo: 'https://openalgo.in/assets/images/android-chrome-512x512.png',
      sameAs: [
        'https://github.com/marketcalls/openalgo',
        'https://x.com/openalgoHQ',
        'https://www.youtube.com/@openalgo',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://openalgo.in/#website',
      name: 'OpenAlgo',
      url: 'https://openalgo.in',
      publisher: { '@id': 'https://openalgo.in/#organization' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'OpenAlgo',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Windows, macOS, Linux',
      softwareVersion: '2.0.4.1',
      license: 'https://github.com/marketcalls/openalgo/blob/main/License.md',
      url: 'https://openalgo.in',
      downloadUrl: 'https://github.com/marketcalls/openalgo',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      publisher: { '@id': 'https://openalgo.in/#organization' },
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <div className="flex min-h-screen flex-col surface-lowest">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
}
