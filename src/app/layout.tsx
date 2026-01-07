import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import QueryProvider from '@/providers/QueryProvider'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://srdcesportovce.cz'),
  title: {
    default: 'Srdce sportovce | Preventivní kardiologie pro sportovce',
    template: '%s | Srdce sportovce',
  },
  description:
    'Preventivní kardiologické vyšetření pro sportovce všech věkových kategorií a disciplín. EKG screening, echokardiografie, zátěžové testy. Brandýs nad Labem.',
  keywords: [
    'kardiologie sportovců',
    'preventivní vyšetření',
    'EKG screening',
    'echokardiografie',
    'sportovní kardiologie',
    'Brandýs nad Labem',
    'vyšetření srdce',
    'sportovec',
    'screening',
    'MUDr. Jiří Krupička',
    'MEDICUS SERVICES',
  ],
  authors: [{ name: 'MEDICUS SERVICES s.r.o.' }],
  creator: 'MEDICUS SERVICES s.r.o.',
  publisher: 'MEDICUS SERVICES s.r.o.',
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: [
      { url: '/favicon.png', sizes: '96x96', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Srdce sportovce | Preventivní kardiologie pro sportovce',
    description:
      'Preventivní kardiologické vyšetření pro ty, kteří chtějí sportovat bez obav. Odhalíme skryté srdeční vady dříve, než způsobí problémy.',
    url: 'https://srdcesportovce.cz',
    siteName: 'Srdce sportovce',
    locale: 'cs_CZ',
    type: 'website',
    images: [
      {
        url: '/favicon.png',
        width: 96,
        height: 96,
        alt: 'Srdce sportovce',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Srdce sportovce | Preventivní kardiologie pro sportovce',
    description:
      'Preventivní kardiologické vyšetření pro ty, kteří chtějí sportovat bez obav.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: 'Srdce sportovce',
    description:
      'Preventivní kardiologické vyšetření pro sportovce všech věkových kategorií a disciplín',
    url: 'https://srdcesportovce.cz',
    logo: 'https://srdcesportovce.cz/favicon.png',
    image: 'https://srdcesportovce.cz/favicon.png',
    telephone: '+420 326 901 111',
    email: 'info@medicus-services.cz',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pražská 1316',
      addressLocality: 'Brandýs nad Labem',
      postalCode: '250 01',
      addressCountry: 'CZ',
    },
    priceRange: '$$',
    medicalSpecialty: 'Cardiology',
  }

  return (
    <html lang="cs">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <QueryProvider>
          <Navigation />
          {children}
          <Footer />
        </QueryProvider>
      </body>
    </html>
  )
}
