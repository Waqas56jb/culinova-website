import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Globe, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { navLinks } from '../data/content'
import AppointmentModal from './AppointmentModal'

export default function Header() {
  const { t, lang, toggleLang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [modal, setModal] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-mist bg-white transition-shadow duration-300 ${
          scrolled || open ? 'shadow-sm' : ''
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/culinova-logo.png"
              alt={t.brand}
              className="h-8 w-auto max-w-[140px] object-contain sm:h-10 sm:max-w-[180px] md:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition xl:px-3 ${
                    isActive ? 'text-copper' : 'text-steel hover:text-ink'
                  }`
                }
              >
                {t.nav[link.key]}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-steel transition hover:bg-mist hover:text-ink"
              aria-label="Switch language"
            >
              <Globe size={15} />
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>

            <a
              href={`/care?lang=${lang}`}
              className="group inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-white ring-1 ring-[#c9a23f]/60 transition hover:bg-black sm:px-3.5 sm:py-2.5 sm:text-sm"
            >
              <ShieldCheck size={16} className="shrink-0 text-[#e3c063]" />
              <span className="whitespace-nowrap">{t.nav.care}</span>
            </a>

            <button
              type="button"
              onClick={() => setModal(true)}
              className="hidden whitespace-nowrap rounded-lg bg-copper px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-copper-dark sm:inline-flex lg:hidden xl:inline-flex"
            >
              {t.nav.appointment}
            </button>

            <button
              type="button"
              className="inline-flex rounded-lg p-2 text-ink lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-mist bg-white lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-sm font-medium ${
                      isActive ? 'bg-mist text-copper' : 'text-ink hover:bg-mist'
                    }`
                  }
                >
                  {t.nav[link.key]}
                </NavLink>
              ))}
              <a
                href={`/care?lang=${lang}`}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white"
              >
                <ShieldCheck size={16} className="text-[#e3c063]" />
                {t.nav.careBadge} · {t.nav.care}
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  setModal(true)
                }}
                className="rounded-lg bg-copper px-4 py-3 text-sm font-semibold text-white"
              >
                {t.nav.appointment}
              </button>
            </nav>
          </div>
        )}
      </header>

      <AppointmentModal open={modal} onClose={() => setModal(false)} />
    </>
  )
}
