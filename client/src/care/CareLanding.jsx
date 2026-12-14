import { useEffect, useState } from 'react'
import {
  CalendarCheck,
  ChefHat,
  ClipboardCheck,
  Cog,
  CookingPot,
  Coffee,
  Factory,
  Hospital,
  Hotel,
  Package,
  RefreshCw,
  School,
  Shirt,
  ShieldCheck,
  Sparkles,
  Truck,
  WashingMachine,
  Wrench,
} from 'lucide-react'
import BookingForm from './BookingForm'
import { CARE_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from './i18n'
import { CheckIcon, MailIcon, WhatsAppIcon } from './icons'

const SERVICE_ICONS = [ShieldCheck, Sparkles, ClipboardCheck, Wrench, Package, CalendarCheck]
const SOLUTION_ICONS = [Truck, RefreshCw, Cog, ChefHat, Factory, WashingMachine]
const INDUSTRY_ICONS = [Hotel, Coffee, Hospital, School, CookingPot, Shirt]

const LOGO_SRC = '/care/culinova-care-logo.jpg'

export default function CareLanding({ t, lang, onToggleLang }) {
  const wa = whatsappLink(lang)
  const showFloat = useFloatingWhatsApp()

  return (
    <div className="min-h-svh bg-white text-[#0b0b0b]">
      {/* Top bar */}
      <header className="border-b border-neutral-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 sm:py-2.5">
          <a href="/care" aria-label="CULINOVA CARE">
            {/* Approved logo — used exactly as supplied */}
            <img
              src={LOGO_SRC}
              alt="CULINOVA CARE — Engineered for Reliability"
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
            <p className="hidden items-center gap-2 rounded-full border sm:inline-flex border-[#d9bf74] bg-[#fbf6e7] px-3 py-1 text-xs font-bold tracking-wide text-[#7a5c12]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b8902b]" />
              {t.eyebrow}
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

      {/* About the division */}
      <section>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center md:gap-12 md:py-16">
          <div>
            <p className="care-eyebrow">{t.about.eyebrow}</p>
            <h2 className="care-h2">{t.about.title}</h2>
            <p className="mt-5 text-lg leading-relaxed font-semibold">{t.about.lead}</p>
            <p className="mt-3 leading-relaxed text-neutral-600">{t.about.body}</p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {t.about.stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-neutral-200 bg-[#faf8f2] p-5 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-3xl font-extrabold text-[#a9801f] sm:text-4xl" dir="ltr">
                    {s.value}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-neutral-600">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CARE services */}
      <section className="border-t border-neutral-100 bg-[#fcfbf7]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <p className="care-eyebrow">{t.servicesEyebrow}</p>
          <h2 className="care-h2">{t.servicesTitle}</h2>
          <p className="mt-4 max-w-2xl text-neutral-600">{t.servicesIntro}</p>
          <CardGrid items={t.services} icons={SERVICE_ICONS} />
        </div>
      </section>

      {/* Comprehensive engineering solutions */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <p className="care-eyebrow">{t.solutionsEyebrow}</p>
          <h2 className="care-h2">{t.solutionsTitle}</h2>
          <p className="mt-4 max-w-3xl text-neutral-600">{t.solutionsIntro}</p>
          <CardGrid items={t.solutions} icons={SOLUTION_ICONS} dark />
        </div>
      </section>

      {/* Equipment + industries */}
      <section className="border-t border-neutral-100 bg-[#fcfbf7]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-12 md:py-16">
          <div>
            <h2 className="care-h2">{t.equipmentTitle}</h2>
            <p className="mt-4 text-neutral-600">{t.equipmentIntro}</p>
            <ul className="mt-6 grid gap-2.5">
              {t.equipment.map((e) => (
                <li key={e} className="flex items-start gap-3 text-[15px] font-medium">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-black text-[#e3c063]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="care-h2">{t.industriesTitle}</h2>
            <p className="mt-4 text-neutral-600">{t.industriesIntro}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {t.industries.map((name, i) => {
                const Icon = INDUSTRY_ICONS[i]
                return (
                  <li key={name} className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 text-sm font-semibold">
                    <Icon className="h-5 w-5 shrink-0 text-[#a9801f]" strokeWidth={1.75} aria-hidden="true" />
                    {name}
                  </li>
                )
              })}
            </ul>
            <p className="mt-6 text-xs font-bold tracking-wider text-neutral-500 uppercase">{t.projectsLabel}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">{t.projects.join(' · ')}</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="care-h2">{t.howTitle}</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.how.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-neutral-200 p-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-black text-sm font-bold text-[#e3c063]">
                  {i + 1}
                </span>
                <p className="mt-4 font-bold">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why CULINOVA */}
      <section className="bg-[#0b0b0b] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <h2 className="care-h2 text-white">{t.whyTitle}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* Final CTA */}
      <section className="border-t border-neutral-100 bg-[#faf8f2]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-12 text-center sm:px-6">
          <div>
            <h2 className="care-h2">{t.ctaTitle}</h2>
            <p className="mt-4 text-neutral-600">{t.ctaBody}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="#book" className="care-btn-primary px-8">
              {t.ctaBook}
            </a>
            <a href={wa} target="_blank" rel="noopener" className="care-btn-wa px-8">
              <WhatsAppIcon className="h-5 w-5" />
              {t.ctaWhatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Contact / footer */}
      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-semibold">{t.footer}</p>
            <a href="/" className="mt-1 inline-block text-neutral-500 underline-offset-4 hover:text-[#a9801f] hover:underline">
              {t.mainSite} ↗
            </a>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <a href={wa} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-[#a9801f]">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span dir="ltr">{WHATSAPP_DISPLAY}</span>
            </a>
            <a href={`mailto:${CARE_EMAIL}`} className="inline-flex items-center gap-2 hover:text-[#a9801f]">
              <MailIcon className="h-4 w-4 text-[#a9801f]" />
              <span dir="ltr">{CARE_EMAIL}</span>
            </a>
          </div>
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

function CardGrid({ items, icons, dark = false }) {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const Icon = icons[i]
        return (
          <li
            key={item.title}
            className="rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-[#c9a23f]"
          >
            <span
              className={`grid h-11 w-11 place-items-center rounded-xl ${
                dark ? 'bg-black text-[#e3c063]' : 'bg-[#f7f0dc] text-[#a9801f]'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <p className="mt-4 font-bold">{item.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.desc}</p>
          </li>
        )
      })}
    </ul>
  )
}
