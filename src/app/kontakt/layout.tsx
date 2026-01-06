import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Kontaktujte nás pro objednání kardiologického vyšetření pro sportovce. Telefon: +420 702 195 166, email: info@srdcesportovce.cz. Brandýs nad Labem.',
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
