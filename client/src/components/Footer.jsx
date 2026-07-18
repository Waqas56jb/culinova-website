import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { navLinks } from '../data/content'

export default function Footer() {
  const { t } = useLanguage()
  const f = t.footer
  const c = t.contact

  return (
    <footer className="bg-ink text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{f.cta}</h2>
            <p className="mt-3 text-white/65">{f.ctaBody}</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex rounded-lg bg-copper px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-copper-light hover:text-ink"
          >
            {t.cta.contact}
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/">
            <img
              src="/culinova-logo.png"
              alt={t.brand}
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/60">{t.tagline}</p>
          <div className="mt-6 space-y-3 text-sm text-white/70">
            <p className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-copper-light" />
              <span>{c.address}</span>
            </p>
            <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-white">
              <Phone size={16} className="shrink-0 text-copper-light" />
              {c.phone}
            </a>
            <a href={`mailto:${c.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail size={16} className="shrink-0 text-copper-light" />
              {c.email}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-copper-light">
            {f.quickLinks}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-sm text-white/65 transition hover:text-white">
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-copper-light">
            {f.services}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {t.services.items.slice(0, 6).map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/services/${item.slug}`}
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-copper-light">
            {f.follow}
          </h3>
          <p className="mt-4 text-sm text-white/60">{c.cr}</p>
          <div className="mt-5 flex gap-3">
            {['LI', 'IG', 'X'].map((s) => (
              <span
                key={s}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-xs font-semibold text-white/70"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-white/45 sm:px-6 lg:px-8">
          {f.rights}
        </p>
      </div>
    </footer>
  )
}
