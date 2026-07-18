import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, Stagger, StaggerItem } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'
import BrandMarquee from '../components/BrandMarquee'

export default function Equipment() {
  const { t } = useLanguage()
  const e = t.equipment

  return (
    <>
      <PageHero image={images.network} eyebrow={e.eyebrow} title={e.title} subtitle={e.subtitle} />

      <BrandMarquee />

      <section className="bg-snow py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <Stagger className="grid grid-cols-2 gap-3" stagger={0.1}>
            {[images.stainless, images.equipment, images.kitchen2, images.laundry].map((src) => (
              <StaggerItem key={src}>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={src}
                    alt=""
                    className="aspect-square w-full object-cover transition duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <div>
            <FadeIn delay={0.08} direction="left">
              <p className="text-lg leading-relaxed text-steel">{e.subtitle}</p>
            </FadeIn>
            <Stagger className="mt-8 space-y-3" delay={0.12}>
              {e.points.map((point) => (
                <StaggerItem key={point}>
                  <div className="flex items-start gap-3 rounded-xl bg-white p-4 transition hover:-translate-y-0.5">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-copper" />
                    <span className="text-sm text-ink">{point}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <FadeIn delay={0.2}>
              <Link
                to="/contact"
                className="mt-8 inline-flex rounded-lg bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-ink-soft"
              >
                {t.cta.contact}
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-5xl font-bold text-copper sm:text-7xl">65+</p>
            <p className="mt-3 text-lg text-white/70">{t.whoWeAre.stats[2].label}</p>
            <p className="mx-auto mt-6 max-w-2xl text-white/55">{t.services.items[2].desc}</p>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
