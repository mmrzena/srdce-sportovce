import type { Metadata } from 'next'
import Link from 'next/link'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRight'

export const metadata: Metadata = {
  title: 'O programu',
  description:
    'Preventivní kardiologické vyšetření pro sportovce. Založeno MUDr. Jiřím Krupičkou s více než 30 lety zkušeností v kardiologii.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Header Section */}
      <section className="bg-gradient-to-b from-brand-gray/50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-4">O programu</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-brand-navy mb-6">
              Srdce sportovce
            </h1>
            <p className="text-lg text-brand-slate leading-relaxed">
              Preventivní kardiologický program zaměřený na včasnou detekci srdečních onemocnění u
              sportovců všech věkových kategorií a výkonnostních úrovní.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">
                  Naše mise
                </p>
                <h2 className="text-3xl font-semibold text-brand-navy mb-6">
                  Bezpečný sport pro všechny
                </h2>
                <div className="space-y-4 text-brand-slate leading-relaxed">
                  <p>
                    Program Srdce sportovce vznikl z potřeby zajistit komplexní kardiologické
                    screeningové vyšetření pro sportovce, které by bylo dostupné, kvalitní a
                    provedené zkušenými odborníky.
                  </p>
                  <p>
                    Náhlá srdeční smrt při sportu je vzácná, ale tragická událost. Ve většině případů
                    je způsobena vrozeným nebo získaným srdečním onemocněním, které mohlo být odhaleno
                    preventivním vyšetřením.
                  </p>
                  <p>
                    Naším cílem je poskytnout sportovcům možnost ujistit se, že jejich srdce je
                    zdravé a připravené na sportovní výkony, a v případě nálezu zajistit odbornou péči
                    a doporučení.
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border border-brand-gray bg-gradient-to-br from-brand-teal/5 to-brand-aqua/5 p-8">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-brand-teal/10 flex items-center justify-center">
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
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-navy mb-2">Prevence</h3>
                      <p className="text-sm text-brand-slate">
                        Včasná detekce srdečních vad před vznikem komplikací
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-brand-aqua/10 flex items-center justify-center">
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
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-navy mb-2">Vzdělávání</h3>
                      <p className="text-sm text-brand-slate">
                        Osvěta o rizicích a významu kardiologického screeningu
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center">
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
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-navy mb-2">Dostupnost</h3>
                      <p className="text-sm text-brand-slate">
                        Vyšetření pro jednotlivce i celé sportovní týmy
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 bg-brand-gray/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="rounded-3xl border border-brand-gray bg-white p-10 shadow-xl">
              <div className="grid gap-8 lg:grid-cols-[2fr,3fr] items-start">
                <div className="space-y-4">
                  <div className="rounded-2xl bg-gradient-to-br from-brand-navy to-brand-blue p-8 text-white">
                    <p className="text-xs uppercase tracking-[0.4em] text-brand-aqua/80 mb-2">
                      Zakladatel
                    </p>
                    <h3 className="text-2xl font-semibold mb-2">MUDr. Jiří Krupička, Ph.D.</h3>
                    <p className="text-sm text-white/80">Kardiolog</p>
                  </div>
                </div>
                <div className="space-y-4 text-brand-slate leading-relaxed">
                  <p>
                    Program Srdce sportovce založil <strong>MUDr. Jiří Krupička, Ph.D.</strong>, uznávaný
                    kardiolog s více než <strong>30 lety praxe</strong> v oboru kardiologie.
                  </p>
                  <p>
                    MUDr. Krupička, Ph.D. se dlouhodobě věnuje preventivní kardiologii a screeningovým
                    vyšetřením sportovců. Jeho zkušenosti zahrnují práci s profesionálními sportovci i
                    amatéry napříč různými disciplínami.
                  </p>
                  <p>
                    Vyšetření probíhají na kardiologické ambulanci{' '}
                    <a
                      href="https://kardiologiebrandys.cz/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-teal hover:text-brand-aqua transition underline"
                    >
                      MEDICUS SERVICES s.r.o.
                    </a>{' '}
                    v Brandýse nad Labem, která disponuje moderním vybavením a týmem zkušených
                    odborníků.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">Průběh</p>
              <h2 className="text-3xl font-semibold text-brand-navy mb-4">Jak to probíhá</h2>
              <p className="text-brand-slate max-w-2xl mx-auto">
                Celé vyšetření je navrženo tak, aby bylo rychlé, pohodlné a co nejméně zatěžující
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: '1',
                  title: 'Objednání',
                  description:
                    'Kontaktujte nás telefonicky nebo prostřednictvím formuláře a domluvte si termín.',
                },
                {
                  step: '2',
                  title: 'Vyšetření',
                  description:
                    'Vyšetření zahrnuje anamnézu, EKG a echokardiografii. Trvá přibližně 45-60 minut.',
                },
                {
                  step: '3',
                  title: 'Vyhodnocení',
                  description:
                    'Lékař vyhodnotí výsledky a případné nálezy s vámi okamžitě konzultuje.',
                },
                {
                  step: '4',
                  title: 'Doporučení',
                  description:
                    'Získáte písemný záznam a doporučení pro další sportovní aktivity či léčbu.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-brand-gray bg-white p-6 shadow-lg"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-teal/10 flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-brand-teal">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-brand-navy mb-2">{item.title}</h3>
                  <p className="text-sm text-brand-slate leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-brand-gray/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-3xl border border-brand-gray bg-white p-10 shadow-xl">
              <div className="text-center mb-8">
                <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">Kde nás najdete</p>
                <h2 className="text-3xl font-semibold text-brand-navy mb-4">Brandýs nad Labem</h2>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-4">
                  <h3 className="font-semibold text-brand-navy">Adresa</h3>
                  <p className="text-brand-slate">
                    <a
                      href="https://kardiologiebrandys.cz/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-teal hover:text-brand-aqua transition underline"
                    >
                      MEDICUS SERVICES s.r.o.
                    </a>
                    <br />
                    Nádražní 1317/5
                    <br />
                    250 01 Brandýs nad Labem
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold text-brand-navy">Ordinační hodiny pro sportovce</h3>
                  <p className="text-brand-slate">
                    <strong>Každý čtvrtek od 15:30</strong>
                    <br />
                    Objednání nutné předem
                  </p>
                  <div className="pt-3 border-t border-brand-gray/50">
                    <p className="font-semibold text-brand-navy mb-1">Výjezdy ke klubům (15+ lidí)</p>
                    <p className="text-sm text-brand-slate">
                      U skupin nad 15 lidí přijedeme se vším potřebným vybavením a vyšetříme celý
                      klub najednou přímo na místě.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="rounded-[32px] border border-brand-gray bg-gradient-to-r from-brand-teal to-brand-aqua p-10 text-white shadow-2xl max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-4">Zajímá vás vyšetření?</h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Kontaktujte nás a domluvte si termín vyšetření. Jsme tu pro vás.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-brand-navy shadow-lg transition hover:bg-white/90"
              >
                Kontaktovat nás
                <ArrowUpRightIcon />
              </Link>
              <Link
                href="/sluzby"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Přehled služeb
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
