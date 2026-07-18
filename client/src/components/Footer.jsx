import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { navLinks } from '../data/content'
import { FadeIn, Stagger, StaggerItem } from './FadeIn'

export default function Footer() {
  const { t } = useLanguage()
  const f = t.footer
  const c = t.contact

  return (
    <footer className="border-t border-mist bg-white text-ink">
      <div className="border-b border-mist bg-snow">
        <FadeIn className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-10 sm:gap-6 sm:px-6 sm:py-14 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">
              {f.cta}
            </h2>
            <p className="mt-2 text-sm text-steel sm:mt-3 sm:text-base">{f.ctaBody}</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-full justify-center rounded-lg bg-copper px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-copper-dark sm:w-auto"
          >
            {t.cta.contact}
          </Link>
        </FadeIn>
      </div>

      <Stagger
        className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-4 lg:px-8"
        stagger={0.1}
      >
        <StaggerItem className="sm:col-span-2 lg:col-span-1">
          <Link to="/">
            <img
              src="/culinova-logo.png"
              alt={t.brand}
              className="h-10 w-auto max-w-[180px] object-contain sm:h-12"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-steel">{t.tagline}</p>
          <div className="mt-6 space-y-3 text-sm text-steel">
            <p className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-copper" />
              <span>{c.address}</span>
            </p>
            <a
              href={`tel:${c.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 transition hover:text-ink"
            >
              <Phone size={16} className="shrink-0 text-copper" />
              <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
                {c.phone}
              </span>
            </a>
            <a
              href={`mailto:${c.email}`}
              className="flex items-center gap-2 transition hover:text-ink"
            >
              <Mail size={16} className="shrink-0 text-copper" />
              {c.email}
            </a>
          </div>
        </StaggerItem>

        <StaggerItem>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-copper">
            {f.quickLinks}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-sm text-steel transition hover:text-ink">
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-copper">
            {f.services}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {t.services.items.slice(0, 6).map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/services/${item.slug}`}
                  className="text-sm text-steel transition hover:text-ink"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-copper">
            {f.follow}
          </h3>
          <p className="mt-4 text-sm text-steel">{c.cr}</p>
          <div className="mt-5 flex gap-3">
            {['LI', 'IG', 'X'].map((s) => (
              <span
                key={s}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-mist text-xs font-semibold text-steel"
              >
                {s}
              </span>
            ))}
          </div>
        </StaggerItem>
      </Stagger>

      <div className="border-t border-mist bg-snow">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-steel-light sm:px-6 lg:px-8">
          {f.rights}
        </p>
      </div>
    </footer>
  )
}
