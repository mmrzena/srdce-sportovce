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
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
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
        width: 512,
        height: 512,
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
  return (
    <html lang="cs">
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
