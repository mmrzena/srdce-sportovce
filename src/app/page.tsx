import Link from 'next/link'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRight'
import { services } from '@/data/services'
import { partners } from '@/data/partners'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Sports-oriented, dynamic */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-blue to-brand-navy text-white">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute -top-24 right-0 h-72 w-96 rounded-full bg-brand-teal blur-3xl" />
          <div className="absolute top-1/3 left-0 h-80 w-80 rounded-full bg-brand-aqua blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-brand-red blur-3xl" />
        </div>
        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center space-y-8">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-brand-aqua/90 mb-4">
                Preventivní kardiologické vyšetření
              </p>
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
                Sportujte s klidem. Vaše srdce má na to.
              </h1>
            </div>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Preventivní kardiologické vyšetření pro ty, kteří chtějí sportovat bez obav. Odhalíme
              skryté srdeční vady dříve, než způsobí problémy.
            </p>

            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-brand-navy shadow-xl shadow-black/20 transition hover:bg-white/90"
              >
                Objednat vyšetření
                <ArrowUpRightIcon />
              </Link>
              <Link
                href="/o-programu"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Více o programu
              </Link>
            </div>

            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-3xl font-bold text-brand-aqua">30+</p>
                <p className="text-xs text-white/80 mt-1">let zkušeností</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-3xl font-bold text-brand-aqua">1000+</p>
                <p className="text-xs text-white/80 mt-1">vyšetřených sportovců</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-3xl font-bold text-brand-aqua">3</p>
                <p className="text-xs text-white/80 mt-1">typy vyšetření</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-3xl font-bold text-brand-aqua">100%</p>
                <p className="text-xs text-white/80 mt-1">bezpečnost</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">
              Naše služby
            </p>
            <h2 className="text-3xl font-semibold text-brand-navy">Co nabízíme</h2>
            <p className="mt-4 text-brand-slate">
              Komplexní kardiologické vyšetření přizpůsobené potřebám sportovců
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
            {services.map((service) => (
              <Link
                key={service.slug}
                href="/sluzby"
                className="group flex flex-col rounded-3xl border border-brand-gray bg-white p-6 shadow-lg shadow-brand-gray/50 transition-all hover:shadow-xl hover:shadow-brand-gray/60 hover:border-brand-aqua/60"
              >
                <div className="flex items-start justify-between">
                  <h3 className="mt-4 text-xl font-semibold text-brand-navy group-hover:text-brand-teal transition-colors">
                    {service.title}
                  </h3>
                  <ArrowUpRightIcon className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity text-brand-teal" />
                </div>
                <p className="mt-2 text-sm text-brand-slate leading-relaxed">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Examination Schedule Banner */}
      <section className="py-12 bg-gradient-to-r from-brand-blue to-brand-blue-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Clinic Hours */}
              <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 text-white">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-brand-teal flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Ordinační hodiny</h3>
                    <p className="text-white/90 leading-relaxed">
                      Sportovcům se v naší ambulanci v Brandýse nad Labem věnujeme{' '}
                      <strong>každý čtvrtek od 15:30</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Service */}
              <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm p-8 text-white">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-brand-aqua flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Výjezdy ke klubům</h3>
                    <p className="text-white/90 leading-relaxed">
                      U skupin <strong>nad 15 lidí</strong> jsme schopni dorazit se vším potřebným
                      vybavením a vyšetřit celý klub najednou.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Athletes Section */}
      <section className="py-16 bg-brand-gray/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">
                Proč je to důležité
              </p>
              <h2 className="text-3xl font-semibold text-brand-navy">Pro sportovce</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg">
                <div className="rounded-full bg-brand-teal/10 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-brand-teal"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-brand-navy mb-3">
                  Skryté srdeční vady
                </h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  Mnoho srdečních onemocnění nevykazuje žádné příznaky, dokud nedojde k závažné
                  situaci. Preventivní vyšetření je včas odhalí.
                </p>
              </div>

              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg">
                <div className="rounded-full bg-brand-aqua/10 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-brand-aqua"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-brand-navy mb-3">Vysoká zátěž</h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  Sport zatěžuje srdce mnohem více než běžné denní aktivity. Vyšetření ověří, že
                  vaše srdce je na tuto zátěž připraveno.
                </p>
              </div>

              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg">
                <div className="rounded-full bg-brand-red/10 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-brand-red"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-brand-navy mb-3">Prevence</h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  Včasná detekce umožňuje prevenci závažných komplikací a umožní vám sportovat
                  bezpečně i dlouhodobě.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl border border-brand-gray bg-white/95 p-10 shadow-xl max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-2">
                Důvěřují nám
              </p>
              <h2 className="text-2xl font-semibold text-brand-navy">Naši partneři</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="flex items-center justify-center rounded-2xl border border-brand-gray/60 bg-brand-sand p-6 transition hover:border-brand-teal/40"
                >
                  <span className="text-sm font-semibold text-brand-navy text-center">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="rounded-[32px] border border-brand-gray bg-gradient-to-r from-brand-blue to-brand-blue-dark p-10 text-white shadow-2xl max-w-6xl mx-auto">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.4em] text-brand-aqua/80">
                  Potřebujete vyšetření?
                </p>
                <h2 className="mt-3 text-3xl font-semibold">Objednejte se ještě dnes</h2>
                <p className="mt-4 text-white/80">
                  Jsme připraveni provést kompletní kardiologické vyšetření pro jednotlivé sportovce
                  i celé kluby. Kontaktujte nás telefonicky nebo prostřednictvím formuláře.
                </p>
                <div className="mt-6 space-y-2">
                  <a
                    href="tel:+420702195166"
                    className="flex items-center gap-2 text-white font-semibold hover:text-brand-aqua transition"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    +420 702 195 166
                  </a>
                  <a
                    href="mailto:info@srdcesportovce.cz"
                    className="flex items-center gap-2 text-white/80 text-sm hover:text-brand-aqua transition"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    info@srdcesportovce.cz
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  href="/kontakt"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-navy shadow-lg transition hover:bg-white/90"
                >
                  Kontaktní formulář
                  <ArrowUpRightIcon />
                </Link>
                <Link
                  href="/sluzby"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Ceník služeb
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
