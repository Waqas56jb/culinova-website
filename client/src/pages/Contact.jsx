import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHero image={images.contact} eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

      <section className="bg-snow py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <FadeIn>
            <div className="space-y-4 sm:space-y-6">
              <Info icon={Phone} label={c.form.phone} value={c.phone} href={`tel:${c.phone.replace(/\s/g, '')}`} />
              <Info icon={Mail} label={c.form.email} value={c.email} href={`mailto:${c.email}`} />
              <Info icon={MapPin} label={c.addressLabel} value={c.address} />
              <p className="text-sm text-steel-light">{c.cr}</p>
            </div>
            <img
              src={images.about}
              alt=""
              className="mt-8 aspect-[16/10] w-full rounded-xl object-cover sm:mt-10 sm:rounded-2xl"
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="rounded-xl bg-white p-4 sm:rounded-2xl sm:p-6 md:p-8">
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
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-copper px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-copper-dark"
                  >
                    {c.form.submit}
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
  return (
    <Comp
      href={href}
      className="flex items-start gap-4 rounded-2xl bg-white p-5 transition hover:bg-mist/60"
    >
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-copper">
        <Icon size={20} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-steel-light">{label}</p>
        <p className="mt-1 text-ink">{value}</p>
      </div>
    </Comp>
  )
}

function Field({ label, name, type = 'text', as, required }) {
  const cls =
    'w-full rounded-lg border border-mist bg-snow px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20'

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea id={name} name={name} rows={5} className={cls} required={required} />
      ) : (
        <input id={name} name={name} type={type} className={cls} required={required} />
      )}
    </div>
  )
}
