import Link from 'next/link'

const navigation = [
  { label: 'Domů', href: '/' },
  { label: 'O programu', href: '/o-programu' },
  { label: 'Služby', href: '/sluzby' },
  { label: 'Pro sportovce', href: '/pro-sportovce' },
  { label: 'Kontakt', href: '/kontakt' },
]

const partners = [
  { name: 'SK Slavia Praha' },
  { name: 'SC Xaverov' },
  { name: 'ABC Braník' },
  { name: 'MFK Karviná' },
]

export default function Footer() {
  return (
    <footer className="relative mt-16 bg-gradient-to-b from-brand-navy to-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-brand-teal/80 mb-3">
              Preventivní kardiologie
            </p>
            <h3 className="text-3xl font-semibold mb-4">Srdce sportovce</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
              Preventivní kardiologické vyšetření pro ty, kteří chtějí sportovat bez obav
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-brand-teal">Kontakt</h4>
              <div className="space-y-3 text-sm text-gray-300">
                <p>Nádražní 1317/5, 250 01 Brandýs nad Labem</p>
                <div>
                  <p className="text-white font-medium">Koordinátor</p>
                  <p className="text-gray-300 text-sm">Karolína Mrzenová</p>
                  <a className="hover:text-brand-teal transition" href="tel:+420702195166">
                    +420 702 195 166
                  </a>
                </div>
                <div>
                  <p className="text-white font-medium">Klinika</p>
                  <a className="hover:text-brand-teal transition" href="tel:+420326320112">
                    +420 326 320 112
                  </a>
                </div>
                <div>
                  <p className="text-white font-medium">Email</p>
                  <a
                    className="hover:text-brand-teal transition"
                    href="mailto:info@srdcesportovce.cz"
                  >
                    info@srdcesportovce.cz
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-brand-teal">Vyšetření sportovců</h4>
              <div className="space-y-3 text-sm text-gray-300">
                <p className="text-white font-medium">Čtvrtek od 15:30</p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Vyšetření probíhají na kardiologické ambulanci{' '}
                  <a
                    href="https://kardiologiebrandys.cz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-teal hover:text-brand-aqua transition underline"
                  >
                    MEDICUS SERVICES s.r.o.
                  </a>{' '}
                  v Brandýse nad Labem.
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Pro větší sportovní kluby jsou možné i výjezdy přímo na místo.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 text-brand-teal text-center">
              Naši partneři
            </h4>
            <div className="flex flex-wrap gap-2 justify-center">
              {partners.map((partner) => (
                <span
                  key={partner.name}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-200"
                >
                  {partner.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-gray-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Srdce sportovce</p>
          <p>
            MEDICUS SERVICES s.r.o. • IČO 47547898 • Městský soud v Praze, oddíl C, vložka 20327
          </p>
          <nav className="flex flex-wrap gap-4 text-gray-400">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-brand-teal transition">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
