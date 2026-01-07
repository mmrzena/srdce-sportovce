import Link from 'next/link'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRight'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-gray/30 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl md:text-[12rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-aqua">
              404
            </h1>
          </div>

          {/* Error Message */}
          <div className="space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-brand-navy">
              Stránka nebyla nalezena
            </h2>
            <p className="text-lg text-brand-slate leading-relaxed max-w-xl mx-auto">
              Omlouváme se, ale stránka, kterou hledáte, neexistuje nebo byla přesunuta.
            </p>
          </div>

          {/* Quick Links */}
          <div className="rounded-3xl border border-brand-gray bg-white p-8 shadow-xl mb-8">
            <p className="text-sm font-semibold text-brand-navy mb-6">
              Možná hledáte některou z těchto stránek:
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <Link
                href="/"
                className="group flex items-center justify-between rounded-2xl border border-brand-gray bg-brand-gray/30 px-5 py-4 text-left transition hover:border-brand-teal hover:bg-brand-teal/5"
              >
                <span className="font-medium text-brand-navy">Domů</span>
                <ArrowUpRightIcon className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-teal" />
              </Link>
              <Link
                href="/sluzby"
                className="group flex items-center justify-between rounded-2xl border border-brand-gray bg-brand-gray/30 px-5 py-4 text-left transition hover:border-brand-teal hover:bg-brand-teal/5"
              >
                <span className="font-medium text-brand-navy">Služby</span>
                <ArrowUpRightIcon className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-teal" />
              </Link>
              <Link
                href="/pro-sportovce"
                className="group flex items-center justify-between rounded-2xl border border-brand-gray bg-brand-gray/30 px-5 py-4 text-left transition hover:border-brand-teal hover:bg-brand-teal/5"
              >
                <span className="font-medium text-brand-navy">Pro sportovce</span>
                <ArrowUpRightIcon className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-teal" />
              </Link>
              <Link
                href="/kontakt"
                className="group flex items-center justify-between rounded-2xl border border-brand-gray bg-brand-gray/30 px-5 py-4 text-left transition hover:border-brand-teal hover:bg-brand-teal/5"
              >
                <span className="font-medium text-brand-navy">Kontakt</span>
                <ArrowUpRightIcon className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-teal" />
              </Link>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-teal/30 transition hover:bg-brand-teal/90"
            >
              Zpět na hlavní stránku
              <ArrowUpRightIcon />
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-gray px-7 py-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-gray/50"
            >
              Kontaktujte nás
            </Link>
          </div>

          {/* Help Text */}
          <div className="mt-12 pt-8 border-t border-brand-gray/50">
            <p className="text-sm text-brand-slate">
              Potřebujete pomoc? Zavolejte nám na{' '}
              <a
                href="tel:+420702195166"
                className="font-semibold text-brand-teal hover:text-brand-aqua transition"
              >
                +420 702 195 166
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
