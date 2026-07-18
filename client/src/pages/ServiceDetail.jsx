import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { FadeIn } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t, isRtl } = useLanguage()
  const item = t.services.items.find((s) => s.slug === slug)

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-40 text-center">
        <p className="text-steel">Service not found.</p>
        <Link to="/services" className="mt-4 inline-block text-copper">
          ← {t.nav.services}
        </Link>
      </div>
    )
  }

  return (
    <>
      <PageHero image={item.image} eyebrow={t.services.eyebrow} title={item.title} subtitle={item.desc} />

      <section className="bg-snow py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_300px] lg:gap-12 lg:px-8 xl:grid-cols-[1fr_320px]">
          <FadeIn>
            <Link
              to="/services"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-copper sm:mb-8"
            >
              <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} />
              {t.nav.services}
            </Link>
            <div className="overflow-hidden rounded-xl sm:rounded-2xl">
              <img src={item.image} alt={item.title} className="aspect-[16/9] w-full object-cover" />
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-steel sm:mt-10 sm:space-y-6 sm:text-base">
              <p>{item.desc}</p>
              <p>{t.whoWeAre.body}</p>
            </div>
            <ul className="mt-10 space-y-3">
              {t.principles.items.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-copper" />
                  <div>
                    <p className="font-semibold text-ink">{p.title}</p>
                    <p className="text-sm text-steel">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </FadeIn>

          <aside className="mt-12 lg:mt-0">
            <div className="sticky top-28 rounded-2xl bg-ink p-6 text-white">
              <h3 className="font-display text-lg font-bold">{t.cta.title}</h3>
              <p className="mt-2 text-sm text-white/65">{t.cta.body}</p>
              <Link
                to="/contact"
                className="mt-6 inline-flex w-full justify-center rounded-lg bg-copper px-4 py-3 text-sm font-semibold hover:bg-copper-light hover:text-ink"
              >
                {t.cta.contact}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
