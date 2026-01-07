'use client'

import { useState } from 'react'
import { TOPIC_OPTIONS } from '@/data/topics'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Nepodařilo se odeslat zprávu')
      }

      setStatus('success')
      setFormData({ name: '', email: '', phone: '', topic: '', message: '' })
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Nastala neočekávaná chyba')
    }
  }

  return (
    <main className="min-h-screen">
      {/* Header Section */}
      <section className="bg-gradient-to-b from-brand-gray/50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs uppercase tracking-[0.4em] text-brand-teal mb-4">Kontakt</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-brand-navy mb-6">
              Pojďme se domluvit
            </h1>
            <p className="text-lg text-brand-slate leading-relaxed">
              Napište nám nebo nás kontaktujte telefonicky. Rádi zodpovíme vaše dotazy a domluvíme
              termín vyšetření.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1fr,1.3fr]">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-brand-navy mb-6">Kontaktní údaje</h2>
                <div className="space-y-6">
                  <div className="rounded-2xl border border-brand-gray bg-white p-6 shadow-lg">
                    <h3 className="font-semibold text-brand-navy mb-3 flex items-center gap-2">
                      <svg className="w-5 h-5 text-brand-teal" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      Telefon
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div>
                        <p className="text-brand-slate mb-1">Koordinátor</p>
                        <p className="text-brand-navy font-medium text-sm">Karolína Mrzenová</p>
                        <a
                          href="tel:+420702195166"
                          className="text-brand-navy font-semibold hover:text-brand-teal transition"
                        >
                          +420 702 195 166
                        </a>
                      </div>
                      <div>
                        <p className="text-brand-slate mb-1">Klinika</p>
                        <a
                          href="tel:+420326320112"
                          className="text-brand-navy font-semibold hover:text-brand-teal transition"
                        >
                          +420 326 320 112
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-brand-gray bg-white p-6 shadow-lg">
                    <h3 className="font-semibold text-brand-navy mb-3 flex items-center gap-2">
                      <svg className="w-5 h-5 text-brand-teal" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                      Email
                    </h3>
                    <a
                      href="mailto:info@srdcesportovce.cz"
                      className="text-brand-navy font-semibold hover:text-brand-teal transition"
                    >
                      info@srdcesportovce.cz
                    </a>
                  </div>

                  <div className="rounded-2xl border border-brand-gray bg-white p-6 shadow-lg">
                    <h3 className="font-semibold text-brand-navy mb-3 flex items-center gap-2">
                      <svg
                        className="w-5 h-5 text-brand-teal"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      Adresa
                    </h3>
                    <div className="text-sm text-brand-slate">
                      <p>
                        <a
                          href="https://kardiologiebrandys.cz/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-brand-teal hover:text-brand-aqua transition underline"
                        >
                          MEDICUS SERVICES s.r.o.
                        </a>
                      </p>
                      <p>Nádražní 1317/5</p>
                      <p>250 01 Brandýs nad Labem</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border-2 border-brand-teal/30 bg-gradient-to-br from-brand-teal/5 to-brand-aqua/5 p-6 shadow-lg">
                    <h3 className="font-semibold text-brand-navy mb-3 flex items-center gap-2">
                      <svg
                        className="w-5 h-5 text-brand-teal"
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
                      Vyšetření sportovců
                    </h3>
                    <div className="text-sm text-brand-slate space-y-2">
                      <p>
                        <span className="font-semibold text-brand-navy">Každý čtvrtek od 15:30</span>
                        <br />
                        <span className="text-xs">Objednání nutné předem</span>
                      </p>
                      <div className="pt-2 border-t border-brand-gray/50">
                        <p className="font-semibold text-brand-navy mb-1">Výjezdy ke klubům</p>
                        <p className="text-xs">
                          Pro skupiny 15+ lidí přijedeme s vybavením přímo k vám a vyšetříme celý
                          klub najednou.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-xl">
                <h2 className="text-2xl font-semibold text-brand-navy mb-6">Kontaktní formulář</h2>

                {status === 'success' && (
                  <div className="mb-6 rounded-2xl border border-brand-teal/30 bg-brand-teal/5 p-4 animate-form-pop">
                    <p className="text-sm font-semibold text-brand-teal">
                      ✓ Zpráva byla úspěšně odeslána. Brzy se vám ozveme.
                    </p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="mb-6 rounded-2xl border border-brand-red/30 bg-brand-red/5 p-4">
                    <p className="text-sm font-semibold text-brand-red">✗ {errorMessage}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-brand-navy mb-2">
                      Jméno a příjmení <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-2xl border border-brand-gray/80 px-4 py-3 text-sm focus:border-brand-teal focus:outline-none transition"
                      placeholder="Jan Novák"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-brand-navy mb-2">
                      Email <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-2xl border border-brand-gray/80 px-4 py-3 text-sm focus:border-brand-teal focus:outline-none transition"
                      placeholder="jan.novak@email.cz"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-brand-navy mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-2xl border border-brand-gray/80 px-4 py-3 text-sm focus:border-brand-teal focus:outline-none transition"
                      placeholder="+420 123 456 789"
                    />
                  </div>

                  <div>
                    <label htmlFor="topic" className="block text-sm font-semibold text-brand-navy mb-2">
                      Téma <span className="text-brand-red">*</span>
                    </label>
                    <select
                      id="topic"
                      required
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full rounded-2xl border border-brand-gray/80 px-4 py-3 text-sm focus:border-brand-teal focus:outline-none transition"
                    >
                      <option value="">Vyberte téma...</option>
                      {TOPIC_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-brand-navy mb-2"
                    >
                      Zpráva <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-2xl border border-brand-gray/80 px-4 py-3 text-sm focus:border-brand-teal focus:outline-none transition resize-none"
                      placeholder="Napište nám svůj dotaz nebo požadavek..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full rounded-full bg-brand-red px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red-dark disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? 'Odesílání...' : 'Odeslat zprávu'}
                  </button>

                  <p className="text-xs text-brand-slate text-center">
                    Odesláním souhlasíte se zpracováním osobních údajů za účelem zodpovězení dotazu.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
