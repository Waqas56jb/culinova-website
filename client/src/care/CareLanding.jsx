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
import { fetchCampaign } from './api'
import { CARE_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from './i18n'
import { CheckIcon, GlobeIcon, MailIcon, WhatsAppIcon } from './icons'

const SERVICE_ICONS = [ClipboardCheck, ShieldCheck, Sparkles, Wrench, Truck, Package, Building2, CalendarCheck]
const INDUSTRY_ICONS = [Hotel, Coffee, Hospital, ChefHat, WashingMachine, UtensilsCrossed, Croissant, Cloud, School]

// Main services shown in the introduction: maintain, repair, supply, upgrade (indexes into t.services).
const MAIN_SERVICES = [1, 3, 4, 6]

const LOGO_SRC = '/care/culinova-care-logo.jpg'

export default function CareLanding({ t, lang, onToggleLang }) {
  const wa = whatsappLink(lang)
  const showFloat = useFloatingWhatsApp()
  const [campaign, setCampaign] = useState(undefined)
  const offer = campaign && campaign[lang]

  useEffect(() => {
    fetchCampaign().then(setCampaign)
  }, [])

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
          <nav aria-label={t.navLabel} className="hidden items-center gap-6 text-sm font-semibold lg:flex">
            {[
              ['about', t.aboutTitle],
              ['services', t.servicesTitle],
              ['industries', t.industriesTitle],
              ['approach', t.approachTitle],
              ['contact', t.contactTitle],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-neutral-700 hover:text-[#8a6817]">
                {label}
              </a>
            ))}
          </nav>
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

      {/* Introduction: who we are, expertise, value, main services. The form beside it carries the
          current campaign, if any; nothing else on the page depends on it. */}
      <section className="care-hero relative overflow-hidden text-white">
        <div className="relative mx-auto grid max-w-6xl gap-9 px-4 pt-9 pb-10 sm:px-6 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-center lg:gap-14 lg:py-14">
          <div>
            <h1>
              <span className="block text-lg font-bold text-[#e3c063] sm:text-xl">{t.brand}</span>
              <span className="mt-2 block text-[1.85rem] leading-[1.25] font-extrabold text-balance sm:text-4xl sm:leading-[1.2] lg:text-[2.9rem]">
                {t.title}
              </span>
            </h1>
            {t.about.map((para) => (
              <p key={para} className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85 sm:text-[17px]">
                {para}
              </p>
            ))}

            <ul className="mt-7 grid gap-x-6 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-2">
              {MAIN_SERVICES.map((i) => {
                const Icon = SERVICE_ICONS[i]
                return (
                  <li key={t.services[i].title} className="flex items-center gap-3 text-[15px] font-semibold">
                    <Icon className="h-6 w-6 shrink-0 text-[#e3c063]" strokeWidth={1.6} aria-hidden="true" />
                    {t.services[i].title}
                  </li>
                )
              })}
            </ul>
            <a
              href="#services"
              className="mt-6 inline-block py-1 text-[15px] font-semibold text-[#e3c063] underline decoration-[#e3c063]/40 underline-offset-8 hover:decoration-[#e3c063]"
            >
              {t.servicesAll}
            </a>
          </div>

          <div className="text-[#0b0b0b]">
            <BookingForm t={t} lang={lang} offer={offer} />
          </div>
        </div>
      </section>

      {/* About us (continues the introduction) */}
      <section id="about" className="scroll-mt-4">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,380px)_1fr] md:items-center md:gap-14 md:py-20">
          <img
            src="/care/laundry.webp"
            alt={t.aboutImageAlt}
            width="464"
            height="557"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-[5/6]"
          />
          <div>
            <h2 className="care-h2">{t.aboutTitle}</h2>
            <h3 className="mt-6 text-xl font-bold">{t.beyondTitle}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-neutral-700">{t.beyondBody}</p>
            <p className="mt-7 border-s-[3px] border-[#c9a23f] ps-4 text-lg leading-snug font-bold">{t.beyondStrong}</p>
          </div>
        </div>
      </section>

      {/* Our services */}
      <section id="services" className="scroll-mt-4 bg-[#faf7ee]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="care-h2">{t.servicesTitle}</h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-neutral-700">{t.description}</p>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {t.services.map((item, i) => {
              const Icon = SERVICE_ICONS[i]
              return (
                <li key={item.title} className="flex gap-4 border-t border-[#e4d9b8] py-6">
                  <Icon className="mt-0.5 h-7 w-7 shrink-0 text-[#a9801f]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-700">{item.desc}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="scroll-mt-4">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-14">
          <h2 className="care-h2">{t.industriesTitle}</h2>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 md:grid-cols-3">
            {t.industries.map((name, i) => {
              const Icon = INDUSTRY_ICONS[i]
              return (
                <li key={name} className="flex items-center gap-3 text-[15px] font-semibold">
                  <Icon className="h-6 w-6 shrink-0 text-[#a9801f]" strokeWidth={1.6} aria-hidden="true" />
                  {name}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Why CULINOVA CARE + our approach */}
      <section id="approach" className="scroll-mt-4 bg-[#0b0b0b] text-white">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="care-h2">{t.approachTitle}</h2>
            <p className="mt-5 text-lg font-bold text-[#e3c063]">{t.approachTagline}</p>
            <ol className="mt-6">
              {t.approach.map((step, i) => (
                <li key={step} className="flex items-baseline gap-5 border-t border-white/15 py-3.5">
                  <span className="w-7 shrink-0 font-bold text-[#e3c063] tabular-nums" dir="ltr">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[17px] font-semibold">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="care-h2">{t.whyTitle}</h2>
            <ul className="mt-7 grid gap-4">
              {t.why.map((w) => (
                <li key={w} className="flex items-start gap-3 text-[16px] leading-snug text-white/90">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#e3c063]" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact us */}
      <section id="contact" className="scroll-mt-4">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center md:gap-12 md:py-16">
          <div>
            <h2 className="care-h2">{t.contactTitle}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-neutral-700">{t.contactBody}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={wa} target="_blank" rel="noopener" className="care-btn-wa px-8">
                <WhatsAppIcon className="h-5 w-5" />
                {t.ctaWhatsapp}
              </a>
              <a
                href="#book"
                className="inline-flex min-h-[3.25rem] items-center justify-center rounded-[0.875rem] border border-neutral-300 px-8 font-bold hover:border-black"
              >
                {offer?.submit || t.form.title}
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

