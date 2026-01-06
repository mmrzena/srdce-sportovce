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
  ],
  authors: [{ name: 'MEDICUS SERVICES s.r.o.' }],
  openGraph: {
    title: 'Srdce sportovce | Preventivní kardiologie pro sportovce',
    description:
      'Preventivní kardiologické vyšetření pro ty, kteří chtějí sportovat bez obav.',
    locale: 'cs_CZ',
    type: 'website',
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
