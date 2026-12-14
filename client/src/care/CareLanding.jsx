import { useEffect, useState } from 'react'
import {
  Building2,
  CalendarCheck,
  ChefHat,
  ClipboardCheck,
  Cloud,
  Coffee,
  Croissant,
  Hospital,
  Hotel,
  Package,
  School,
  ShieldCheck,
  Sparkles,
  Truck,
  UtensilsCrossed,
  WashingMachine,
  Wrench,
} from 'lucide-react'
import BookingForm from './BookingForm'
import { CARE_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from './i18n'
import { CheckIcon, GlobeIcon, MailIcon, WhatsAppIcon } from './icons'

const SERVICE_ICONS = [ClipboardCheck, ShieldCheck, Sparkles, Wrench, Truck, Package, Building2, CalendarCheck]
const INDUSTRY_ICONS = [Hotel, Coffee, Hospital, ChefHat, WashingMachine, UtensilsCrossed, Croissant, Cloud, School]

const LOGO_SRC = '/care/culinova-care-logo.jpg'

export default function CareLanding({ t, lang, onToggleLang }) {
  const wa = whatsappLink(lang)
  const showFloat = useFloatingWhatsApp()

  return (
    <div className="min-h-svh bg-white text-[#0b0b0b]">
      {/* Top bar */}
      <header className="border-b border-neutral-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 sm:py-2.5">
          <a href={`/care?lang=${lang}`} aria-label={t.homeLabel}>
            {/* Approved logo — used exactly as supplied */}
            <img
              src={LOGO_SRC}
              alt={t.logoAlt}
              width="1367"
              height="603"
              className="h-11 w-auto sm:h-14 md:h-[4.5rem]"
              fetchPriority="high"
            />
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="h-9 rounded-full border border-neutral-300 px-3.5 text-sm font-semibold hover:border-black"
              lang={lang === 'ar' ? 'en' : 'ar'}
            >
              {t.langSwitch}
            </button>
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              aria-label={t.floatingWhatsapp}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-[#25D366] px-3 text-sm font-semibold text-white hover:bg-[#1ebe5b] sm:px-4"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">{t.whatsappLabel}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero + form (form is visible on first screen) */}
      <section className="relative overflow-hidden">
        <div className="care-hero-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-4 px-4 pt-4 pb-10 sm:px-6 md:grid-cols-[1fr_minmax(0,440px)] md:items-center md:gap-12 md:pt-12 md:pb-16">
          <div>
            <p className="hidden text-xs font-bold tracking-[0.25em] text-[#a9801f] sm:block" dir="ltr">
              {t.tagline}
            </p>
            <h1 className="text-[1.45rem] leading-snug sm:mt-3 sm:leading-tight font-extrabold text-balance sm:text-4xl lg:text-5xl">
              {t.title}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-lg">{t.description}</p>
            <ul className="mt-6 hidden grid-cols-2 gap-3 md:grid">
              {t.quickPoints.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[15px] font-medium">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-black text-[#e3c063]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <BookingForm t={t} lang={lang} />
        </div>
      </section>

      {/* Campaign benefits */}
      <section className="bg-[#0b0b0b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <p className="care-eyebrow text-[#e3c063]">{t.benefitsEyebrow}</p>
          <h2 className="care-h2 text-white">{t.benefitsTitle}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.benefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-[15px] font-medium"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ecd07a] to-[#a9801f] text-black">
                  <CheckIcon className="h-4 w-4" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About us */}
      <section>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,320px)_1fr] md:gap-12 md:py-16">
          <h2 className="care-h2">{t.aboutTitle}</h2>
          <div className="space-y-4 text-[17px] leading-relaxed text-neutral-700">
            {t.about.map((para, i) => (
              <p key={i} className={i === 0 ? 'font-semibold text-black' : undefined}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Our services */}
      <section className="border-t border-neutral-100 bg-[#fcfbf7]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="care-h2">{t.servicesTitle}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.map((item, i) => {
              const Icon = SERVICE_ICONS[i]
              return (
                <li
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-[#c9a23f]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-black text-[#e3c063]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.desc}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="care-h2">{t.industriesTitle}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {t.industries.map((name, i) => {
              const Icon = INDUSTRY_ICONS[i]
              return (
                <li
                  key={name}
                  className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 text-sm font-semibold sm:p-4 sm:text-[15px]"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#a9801f]" strokeWidth={1.75} aria-hidden="true" />
                  {name}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Why CULINOVA CARE */}
      <section className="bg-[#0b0b0b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="care-h2 text-white">{t.whyTitle}</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.why.map((w) => (
              <li key={w} className="flex items-start gap-3 text-[15px] leading-snug text-white/90">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ecd07a] to-[#a9801f] text-black">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our approach */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="care-h2">{t.approachTitle}</h2>
          <p className="mt-5 text-xl font-extrabold text-[#a9801f] sm:text-2xl">{t.approachTagline}</p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {t.approach.map((step, i) => (
              <li key={step} className="rounded-2xl border border-neutral-200 p-5">
                <span className="text-2xl font-extrabold text-[#c9a23f]" dir="ltr">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-bold leading-snug">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Beyond maintenance */}
      <section className="border-y border-[#ece2c4] bg-[#faf6ea]">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 md:py-16">
          <h2 className="care-h2">{t.beyondTitle}</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-neutral-700">{t.beyondBody}</p>
          <p className="mt-6 text-lg font-extrabold sm:text-xl">{t.beyondStrong}</p>
        </div>
      </section>

      {/* Contact us */}
      <section>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center md:gap-12 md:py-16">
          <div>
            <h2 className="care-h2">{t.contactTitle}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-neutral-700">{t.contactBody}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#book" className="care-btn-primary px-8">
                {t.ctaBook}
              </a>
              <a href={wa} target="_blank" rel="noopener" className="care-btn-wa px-8">
                <WhatsAppIcon className="h-5 w-5" />
                {t.ctaWhatsapp}
              </a>
            </div>
          </div>
          <dl className="grid gap-3 rounded-2xl border border-neutral-200 p-5 text-[15px] sm:p-6">
            <div className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366]" />
              <dt className="font-semibold">{t.whatsappLabel}:</dt>
              <dd>
                <a href={wa} target="_blank" rel="noopener" dir="ltr" className="hover:text-[#a9801f]">
                  {WHATSAPP_DISPLAY}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <MailIcon className="h-5 w-5 shrink-0 text-[#a9801f]" />
              <dt className="font-semibold">{t.emailLabel}:</dt>
              <dd>
                <a href={`mailto:${CARE_EMAIL}`} dir="ltr" className="hover:text-[#a9801f]">
                  {CARE_EMAIL}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <GlobeIcon className="h-5 w-5 shrink-0 text-[#a9801f]" />
              <dt className="font-semibold">{t.websiteLabel}:</dt>
              <dd>
                <a href={`/care?lang=${lang}`} dir="ltr" className="hover:text-[#a9801f]">
                  www.culinova.sa/care
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b0b0b] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center sm:px-6">
          <p className="text-sm font-extrabold tracking-[0.18em] text-[#e3c063]">{t.footer}</p>
          <a href="/" className="text-sm text-white/60 underline-offset-4 hover:text-white hover:underline">
            {t.mainSite} ↗
          </a>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={wa}
        target="_blank"
        rel="noopener"
        aria-label={t.floatingWhatsapp}
        className={`fixed bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition duration-300 hover:scale-105 end-4 ${
          showFloat ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        tabIndex={showFloat ? 0 : -1}
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  )
}

// Show the floating WhatsApp button only once the booking form is off-screen,
// so it never covers form fields (the header already has a WhatsApp button).
function useFloatingWhatsApp() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const target = document.querySelector('[data-care-form]')
    if (!target || !('IntersectionObserver' in window)) {
      setShow(true)
      return undefined
    }
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { threshold: 0 })
    io.observe(target)
    return () => io.disconnect()
  }, [])
  return show
}

