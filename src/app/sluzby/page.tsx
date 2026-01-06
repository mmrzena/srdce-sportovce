import type { Metadata } from 'next'
import Link from 'next/link'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRight'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'Služby',
  description:
    'Komplexní kardiologické vyšetření pro sportovce: EKG screening, echokardiografie, zátěžové testování. Ceny a často kladené otázky.',
}

const faqs = [
  {
    question: 'Kolik stojí vyšetření?',
    answer:
      'Cena základního screeningu (EKG + echokardiografie) je 2 500 Kč. Komplexní vyšetření včetně zátěžového testu stojí 3 500 Kč. Pro sportovní kluby nabízíme zvýhodněné balíčky.',
  },
  {
    question: 'Hradí vyšetření pojišťovna?',
    answer:
      'Preventivní screeningové vyšetření sportovců není standardně hrazeno zdravotní pojišťovnou. Vyšetření probíhá jako soukromá služba. V případě konkrétního zdravotního problému nebo doporučení lékaře může být vyšetření hrazeno pojišťovnou.',
  },
  {
    question: 'Jak dlouho trvá vyšetření?',
    answer:
      'Základní vyšetření (EKG + echokardiografie) trvá přibližně 45 minut. Komplexní vyšetření se zátěžovým testem zabere asi 60-90 minut. Výsledky a jejich vyhodnocení získáte ihned na místě.',
  },
  {
    question: 'Je potřeba se objednat?',
    answer:
      'Ano, vyšetření je nutné objednat předem. Můžete nás kontaktovat telefonicky na +420 702 195 166 nebo prostřednictvím kontaktního formuláře na webu.',
  },
  {
    question: 'Pro koho je vyšetření vhodné?',
    answer:
      'Vyšetření je vhodné pro všechny sportovce - profesionály i amatéry, napříč všemi disciplínami a věkovými kategoriemi. Doporučujeme ho zejména při zahájení intenzivnějšího tréninku, před závodní sezónou nebo pravidelně každé 1-2 roky.',
  },
  {
    question: 'Jak se mám na vyšetření připravit?',
    answer:
      'Speciální příprava není nutná. Doporučujeme přijít v pohodlném oblečení, které umožňuje snadný přístup k hrudníku. Na zátěžový test přineste sportovní obuv. Před vyšetřením se vyhněte těžkému jídlu.',
  },
  {
    question: 'Provádíte také výjezdy ke sportovním klubům?',
    answer:
      'Ano, pro větší sportovní kluby a týmy nabízíme možnost výjezdu přímo na místo. Kontaktujte nás pro bližší informace a cenovou nabídku.',
  },
  {
    question: 'Co když se při vyšetření najde problém?',
    answer:
      'V případě nálezu vás lékař ihned informuje a doporučí další postup. Může to být doporučení k dalšímu vyšetření, úprava tréninkového režimu nebo odborná kardiologická péče. Máte zajištěnou návaznost na specializovanou péči.',
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* Header Section */}
      <section className="bg-gradient-to-b from-brand-gray/50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-4">Naše služby</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-brand-navy mb-6">
              Kardiologická vyšetření
            </h1>
            <p className="text-lg text-brand-slate leading-relaxed">
              Komplexní screeningová vyšetření srdce přizpůsobená potřebám sportovců
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid gap-8">
            {services.map((service, index) => (
              <div
                key={service.slug}
                className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="grid gap-6 lg:grid-cols-[1fr,2fr]">
                  <div>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-teal/10 text-brand-teal font-bold text-xl mb-4">
                      {index + 1}
                    </div>
                    <h2 className="text-2xl font-semibold text-brand-navy mb-3">{service.title}</h2>
                    <p className="text-sm text-brand-slate italic">{service.description}</p>
                  </div>
                  <div className="space-y-4">
                    <p className="text-brand-slate leading-relaxed">{service.fullDescription}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-medium text-brand-teal">
                        Bezbolestné
                      </span>
                      <span className="inline-block rounded-full bg-brand-aqua/10 px-3 py-1 text-xs font-medium text-brand-aqua">
                        Bez záření
                      </span>
                      <span className="inline-block rounded-full bg-brand-red/10 px-3 py-1 text-xs font-medium text-brand-red">
                        Okamžité výsledky
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-brand-gray/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">Ceník</p>
              <h2 className="text-3xl font-semibold text-brand-navy">Přehled cen</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg">
                <h3 className="text-xl font-semibold text-brand-navy mb-2">Základní screening</h3>
                <p className="text-sm text-brand-slate mb-6">
                  EKG screening + Echokardiografie
                </p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold text-brand-teal">2 500</span>
                  <span className="text-brand-slate">Kč</span>
                </div>
                <ul className="space-y-2 text-sm text-brand-slate">
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Anamnéza a konzultace
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Klidové EKG
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Echokardiografické vyšetření
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Písemný záznam a doporučení
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-brand-teal bg-gradient-to-br from-brand-teal/5 to-brand-aqua/5 p-8 shadow-xl relative">
                <div className="absolute -top-3 right-8">
                  <span className="inline-block rounded-full bg-brand-teal px-4 py-1 text-xs font-semibold text-white">
                    Doporučeno
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-brand-navy mb-2">Komplexní vyšetření</h3>
                <p className="text-sm text-brand-slate mb-6">
                  Základní screening + Zátěžový test
                </p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold text-brand-teal">3 500</span>
                  <span className="text-brand-slate">Kč</span>
                </div>
                <ul className="space-y-2 text-sm text-brand-slate">
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Vše ze základního screeningu
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Ergometrické zátěžové vyšetření
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Posouzení reakce srdce na zátěž
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="w-5 h-5 text-brand-teal flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Detailní doporučení pro trénink
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-8 text-center">
              <p className="text-sm text-brand-slate">
                Pro sportovní kluby a týmy nabízíme zvýhodněné balíčky.{' '}
                <Link href="/kontakt" className="font-semibold text-brand-teal hover:text-brand-aqua transition">
                  Kontaktujte nás
                </Link>{' '}
                pro cenovou nabídku.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">
                Často kladené otázky
              </p>
              <h2 className="text-3xl font-semibold text-brand-navy">Máte dotazy?</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-brand-gray bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="text-lg font-semibold text-brand-navy mb-3">{faq.question}</h3>
                  <p className="text-brand-slate leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="rounded-[32px] border border-brand-gray bg-gradient-to-r from-brand-blue to-brand-blue-dark p-10 text-white shadow-2xl max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-4">Připraveni na vyšetření?</h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Objednejte se ještě dnes a zajistěte si kardiologické vyšetření s okamžitým vyhodnocením.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-brand-navy shadow-lg transition hover:bg-white/90"
              >
                Objednat vyšetření
                <ArrowUpRightIcon />
              </Link>
              <a
                href="tel:+420702195166"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                +420 702 195 166
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
