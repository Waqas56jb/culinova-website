import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, RevealImage, Stagger, StaggerItem } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'
import { sendLead } from '../lib/sendLead'

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      await sendLead({
        type: 'contact',
        firstName: String(data.get('firstName') || '').trim(),
        phone: String(data.get('phone') || '').trim(),
        email: String(data.get('email') || '').trim(),
        company: String(data.get('company') || '').trim(),
        subject: String(data.get('subject') || '').trim(),
        message: String(data.get('message') || '').trim(),
      })
      setSent(true)
      form.reset()
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setSending(false)
    }
  }

  const infoItems = [
    { icon: Phone, label: c.form.phone, value: c.phone, href: `tel:${c.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: c.form.email, value: c.email, href: `mailto:${c.email}` },
    { icon: MapPin, label: c.addressLabel, value: c.address },
  ]

  return (
    <>
      <PageHero image={images.contact} eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

      <section className="bg-snow py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Stagger className="space-y-4 sm:space-y-6" stagger={0.1}>
              {infoItems.map((item) => (
                <StaggerItem key={item.label}>
                  <Info {...item} />
                </StaggerItem>
              ))}
            </Stagger>
            <FadeIn delay={0.2}>
              <p className="mt-4 text-sm text-steel-light sm:mt-6">{c.cr}</p>
            </FadeIn>
            <RevealImage className="mt-8 rounded-xl sm:mt-10 sm:rounded-2xl" delay={0.15}>
              <img
                src={images.about}
                alt=""
                className="aspect-[16/10] w-full rounded-xl object-cover sm:rounded-2xl"
              />
            </RevealImage>
          </div>

          <FadeIn delay={0.12} direction="left">
            <div className="rounded-xl bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6 md:p-8">
              {sent ? (
                <p className="py-16 text-center text-lg text-ink">{c.form.success}</p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label={c.form.firstName} name="firstName" required />
                    <Field label={c.form.phone} name="phone" type="tel" required />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label={c.form.email} name="email" type="email" required />
                    <Field label={c.form.company} name="company" />
                  </div>
                  <Field label={c.form.subject} name="subject" required />
                  <Field label={c.form.message} name="message" as="textarea" required />
                  {error && <p className="text-sm text-red-600">{error}</p>}
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full rounded-lg bg-copper px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-copper-dark disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {sending ? 'Sending…' : c.form.submit}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

function Info({ icon: Icon, label, value, href }) {
  const Comp = href ? 'a' : 'div'
  const isPhone = Boolean(href?.startsWith('tel:'))
  return (
    <Comp
      href={href}
      className="flex items-start gap-4 rounded-2xl bg-white p-5 transition hover:-translate-y-0.5 hover:bg-mist/60"
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-copper">
        <Icon size={20} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-steel-light">{label}</p>
        <p
          className="mt-1 text-ink"
          dir={isPhone ? 'ltr' : undefined}
          style={isPhone ? { unicodeBidi: 'isolate' } : undefined}
        >
          {value}
        </p>
      </div>
    </Comp>
  )
}

function Field({ label, name, type = 'text', as, required }) {
  const cls =
    'w-full rounded-lg border border-mist bg-snow px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20'
  const isPhone = type === 'tel'

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea id={name} name={name} rows={5} className={cls} required={required} />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          className={cls}
          required={required}
          dir={isPhone ? 'ltr' : undefined}
        />
      )}
    </div>
  )
}
