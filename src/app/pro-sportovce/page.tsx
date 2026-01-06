import type { Metadata } from 'next'
import Link from 'next/link'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRight'

export const metadata: Metadata = {
  title: 'Pro sportovce',
  description:
    'Proč by měli sportovci podstoupit kardiologické vyšetření? Informace o rizicích, preventivní screeningu a zdraví srdce při sportu.',
}

export default function ForAthletesPage() {
  return (
    <main className="min-h-screen">
      {/* Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-blue to-brand-navy text-white py-20">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-teal blur-3xl" />
          <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-brand-aqua blur-3xl" />
        </div>
        <div className="container relative mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-brand-aqua/90 mb-4">
              Informace pro sportovce
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold mb-6">
              Proč je důležité vyšetření srdce?
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Sport zatěžuje vaše srdce mnohem více než běžné denní aktivity. Preventivní vyšetření
              může zachránit život.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-brand-gray/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold text-brand-navy mb-4">Fakta a čísla</h2>
              <p className="text-brand-slate">
                Náhlá srdeční smrt při sportu je vzácná, ale téměř vždy předvídatelná
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-brand-gray bg-white p-8 text-center shadow-lg">
                <div className="text-5xl font-bold text-brand-red mb-4">80%</div>
                <h3 className="font-semibold text-brand-navy mb-2">Lze předejít</h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  Více než 80 % náhlých srdečních příhod při sportu by mohlo být odhaleno preventivním
                  screeningem
                </p>
              </div>
              <div className="rounded-3xl border border-brand-gray bg-white p-8 text-center shadow-lg">
                <div className="text-5xl font-bold text-brand-teal mb-4">1:50k</div>
                <h3 className="font-semibold text-brand-navy mb-2">Vzácný jev</h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  Náhlá srdeční smrt postihuje přibližně 1 z 50 000 mladých sportovců ročně
                </p>
              </div>
              <div className="rounded-3xl border border-brand-gray bg-white p-8 text-center shadow-lg">
                <div className="text-5xl font-bold text-brand-aqua mb-4">90%</div>
                <h3 className="font-semibold text-brand-navy mb-2">Bez příznaků</h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  Až 90 % postižených nemělo před příhodou žádné varovné příznaky
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Factors Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">
                Rizikové faktory
              </p>
              <h2 className="text-3xl font-semibold text-brand-navy mb-4">
                Kdy byste měli zvážit vyšetření
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-brand-gray bg-white p-6 shadow-lg">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center">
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
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-2">Rodinná anamnéza</h3>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      Výskyt náhlé srdeční smrti, srdečních onemocnění nebo arytmií v rodině před 50.
                      rokem věku
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-brand-gray bg-white p-6 shadow-lg">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center">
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
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-2">Intenzivní trénink</h3>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      Zahajujete intenzivnější tréninkový režim, závodní sezónu nebo profesionální
                      sportovní kariéru
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-brand-gray bg-white p-6 shadow-lg">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-brand-aqua/10 flex items-center justify-center">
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
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-2">Varovné příznaky</h3>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      Bolesti na hrudi, dušnost, palpitace, mdloby nebo závratě při fyzické zátěži
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-brand-gray bg-white p-6 shadow-lg">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-brand-navy/10 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-brand-navy"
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
                    <h3 className="font-semibold text-brand-navy mb-2">Věk nad 35 let</h3>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      S věkem roste riziko ischemické choroby srdeční, doporučujeme pravidelné
                      kontroly
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Conditions Section */}
      <section className="py-16 bg-brand-gray/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">
                Co hledáme
              </p>
              <h2 className="text-3xl font-semibold text-brand-navy mb-4">
                Nejčastější srdeční vady u sportovců
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Hypertrofická kardiomyopatie',
                  description:
                    'Zesílení srdečního svalu, které může způsobit arytmie a náhlou srdeční smrt',
                },
                {
                  title: 'Arytmogenní kardiomyopatie',
                  description: 'Onemocnění srdečního svalu vedoucí k život ohrožujícím arytmiím',
                },
                {
                  title: 'Koronární anomálie',
                  description: 'Vrozené vady věnčitých tepen zásobujících srdce kyslíkem',
                },
                {
                  title: 'Dilatovaná kardiomyopatie',
                  description: 'Rozšíření a oslabení srdečních komor',
                },
                {
                  title: 'Syndrom dlouhého QT',
                  description: 'Porucha elektrické aktivity srdce s rizikem náhlých arytmií',
                },
                {
                  title: 'Chlopenní vady',
                  description: 'Vrozené nebo získané vady srdečních chlopní',
                },
              ].map((condition, index) => (
                <div key={index} className="rounded-2xl border border-brand-gray bg-white p-6 shadow-lg">
                  <h3 className="font-semibold text-brand-navy mb-2">{condition.title}</h3>
                  <p className="text-sm text-brand-slate leading-relaxed">{condition.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-3">Doporučení</p>
              <h2 className="text-3xl font-semibold text-brand-navy mb-4">
                Kdy absolvovat vyšetření
              </h2>
            </div>
            <div className="space-y-6">
              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-brand-teal/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-brand-teal">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-brand-navy mb-2">
                      Před zahájením sportovní kariéry
                    </h3>
                    <p className="text-brand-slate leading-relaxed">
                      Základní screening před zahájením intenzivního tréninku nebo závodní činnosti.
                      Ideální ve věku 12-14 let nebo před vstupem do profesionálního sportu.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-brand-aqua/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-brand-aqua">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-brand-navy mb-2">
                      Pravidelné kontroly
                    </h3>
                    <p className="text-brand-slate leading-relaxed">
                      Opakované vyšetření každé 1-2 roky u aktivních sportovců, zejména v období růstu
                      a dospívání. U profesionálních sportovců ročně.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-brand-red/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-brand-red">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-brand-navy mb-2">
                      Při změně režimu
                    </h3>
                    <p className="text-brand-slate leading-relaxed">
                      Před výrazným zvýšením tréninkové zátěže, změnou sportovní disciplíny nebo
                      návratem ke sportu po delší pauze (zejména u osob nad 35 let).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-brand-teal to-brand-aqua">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">
              Nenechte to náhodě. Zajistěte si vyšetření.
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Preventivní kardiologické vyšetření vám dá jistotu, že můžete sportovat bezpečně a na
              maximum svých možností.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-brand-navy shadow-xl transition hover:bg-white/90"
              >
                Objednat vyšetření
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
