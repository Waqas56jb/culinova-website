import { useState } from 'react'
import DistrictSelect from './DistrictSelect'
import { ACTIVE_CITIES, BUSINESS_TYPES } from './data/cities'
import { getAttribution, registerCare } from './api'
import { whatsappLink } from './i18n'
import { CheckIcon, WhatsAppIcon } from './icons'

const toLatinDigits = (s) =>
  s
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))

function normalizeMobile(value) {
  let digits = toLatinDigits(value).replace(/\D/g, '')
  if (digits.startsWith('00966')) digits = digits.slice(5)
  else if (digits.startsWith('966')) digits = digits.slice(3)
  if (digits.startsWith('0')) digits = digits.slice(1)
  return /^5\d{8}$/.test(digits) ? digits : null
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const initial = {
  businessName: '',
  mobile: '',
  email: '',
  businessType: '',
  cityId: ACTIVE_CITIES[0]?.id || '',
  district: null,
  consent: false,
  website: '', // honeypot
}

export default function BookingForm({ t, lang }) {
  const f = t.form
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [serverError, setServerError] = useState('')

  const city = ACTIVE_CITIES.find((c) => c.id === values.cityId) || ACTIVE_CITIES[0]
  const set = (key) => (e) => {
    const v = e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e
    setValues((prev) => ({ ...prev, [key]: v, ...(key === 'cityId' ? { district: null } : {}) }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate() {
    const next = {}
    if (!normalizeMobile(values.mobile)) next.mobile = f.errors.mobile
    if (!EMAIL_RE.test(values.email.trim())) next.email = f.errors.email
    if (!values.consent) next.consent = f.errors.consent
    return next
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) {
      const first = ['mobile', 'email', 'consent'].find((k) => next[k])
      document.getElementById(`care-${first}`)?.focus()
      return
    }

    setStatus('sending')
    setServerError('')
    const d = values.district
    try {
      await registerCare({
        businessName: values.businessName.trim(),
        mobile: `+966${normalizeMobile(values.mobile)}`,
        email: values.email.trim(),
        businessType: values.businessType,
        city: city.en,
        district: d ? (d.custom ? d.en : `${d.en} / ${d.ar}`) : '',
        consent: values.consent,
        lang,
        website: values.website,
        ...getAttribution(),
      })
      setStatus('done')
      window.dataLayer?.push({ event: 'care_registration' })
      window.fbq?.('track', 'Lead')
    } catch (err) {
      setStatus('error')
      if (err.fields) {
        const mapped = {}
        for (const k of Object.keys(err.fields)) mapped[k] = f.errors[k] || f.errors.server
        setErrors(mapped)
      }
      setServerError(err.network ? f.errors.network : f.errors.server)
    }
  }

  if (status === 'done') {
    return (
      <div className="care-card text-center" role="status" data-care-form aria-live="polite">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#e9c867] to-[#a9801f] text-black">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12.5 10 17 19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold">{t.success.title}</h2>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-neutral-600">{t.success.body}</p>
        <a href={whatsappLink(lang, 'booking')} target="_blank" rel="noopener" className="care-btn-wa mt-6 w-full">
          <WhatsAppIcon className="h-5 w-5" />
          {t.success.whatsapp}
        </a>
        <button
          type="button"
          className="mt-4 text-sm text-neutral-500 underline underline-offset-4 hover:text-black"
          onClick={() => {
            setValues(initial)
            setStatus('idle')
          }}
        >
          {t.success.another}
        </button>
      </div>
    )
  }

  return (
    <form id="book" className="care-card scroll-mt-4" onSubmit={onSubmit} noValidate data-care-form>
      <div className="mb-3 sm:mb-4">
        <p className="care-eyebrow">{f.campaign}</p>
        <h2 className="text-lg font-bold sm:text-xl">{f.title}</h2>
        <p className="mt-1 text-[13px] leading-snug text-neutral-600">{f.subtitle}</p>
        <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold">
          {f.includes.map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#a9801f]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-2.5 sm:gap-3">
        <div>
          <label htmlFor="care-businessName" className="care-label">
            {f.businessName}
          </label>
          <input
            id="care-businessName"
            className="care-input"
            autoComplete="organization"
            placeholder={f.businessNamePh}
            value={values.businessName}
            onChange={set('businessName')}
            maxLength={150}
          />
        </div>

        <div>
          <label htmlFor="care-mobile" className="care-label">
            {f.mobile} <span className="text-[#a9801f]">*</span>
          </label>
          <div className="relative" dir="ltr">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-neutral-200 pl-3.5 pr-3 text-[15px] font-semibold text-neutral-700">
              +966
            </span>
            <input
              id="care-mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              className="care-input pl-[4.6rem] text-left"
              placeholder={f.mobilePh}
              value={values.mobile}
              onChange={set('mobile')}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? 'care-mobile-err' : undefined}
              required
              maxLength={16}
            />
          </div>
          {errors.mobile ? (
            <p id="care-mobile-err" className="care-error">
              {errors.mobile}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="care-email" className="care-label">
            {f.email} <span className="text-[#a9801f]">*</span>
          </label>
          <input
            id="care-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            className="care-input text-left"
            placeholder={f.emailPh}
            value={values.email}
            onChange={set('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'care-email-err' : undefined}
            required
            maxLength={254}
          />
          {errors.email ? (
            <p id="care-email-err" className="care-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="care-businessType" className="care-label">
              {f.businessType}
            </label>
            <select
              id="care-businessType"
              className="care-input care-select"
              value={values.businessType}
              onChange={set('businessType')}
            >
              <option value="">{f.businessTypePh}</option>
              {BUSINESS_TYPES.map((b) => (
                <option key={b.value} value={b.value}>
                  {b[lang]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="care-city" className="care-label">
              {f.city}
            </label>
            <select
              id="care-city"
              className="care-input care-select"
              value={values.cityId}
              onChange={set('cityId')}
            >
              {ACTIVE_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <DistrictSelect
          key={city.id}
          districts={city.districts}
          lang={lang}
          value={values.district}
          onChange={set('district')}
          label={f.district}
          placeholder={f.districtPh}
          noMatch={f.districtNoMatch}
          clearLabel={f.districtClear}
        />

        {/* Honeypot — hidden from people, bots fill it */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} name="website" />
        </div>

        <div className="mt-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-neutral-700">
            <input
              id="care-consent"
              type="checkbox"
              className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#a9801f]"
              checked={values.consent}
              onChange={set('consent')}
              aria-invalid={Boolean(errors.consent)}
            />
            <span>
              {f.consent} <span className="text-neutral-500">{f.privacy}</span>
            </span>
          </label>
          {errors.consent ? <p className="care-error">{errors.consent}</p> : null}
        </div>

        <button type="submit" className="care-btn-primary mt-1 w-full" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
              {f.sending}
            </>
          ) : (
            f.submit
          )}
        </button>

        {serverError ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {serverError}{' '}
            <a href={whatsappLink(lang, 'booking')} target="_blank" rel="noopener" className="font-semibold underline">
              {t.whatsappWord}
            </a>
          </p>
        ) : null}
      </div>
    </form>
  )
}
