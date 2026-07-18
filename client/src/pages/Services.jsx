import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, Stagger, StaggerItem } from '../components/FadeIn'
import { SectionHeading } from '../components/SectionHeading'
import { PageHero } from '../components/PageHero'

export default function Services() {
  const { t } = useLanguage()

  return (
    <>
      <PageHero
        image={images.equipment}
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        subtitle={t.services.subtitle}
      />

      <section className="bg-snow py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
            {t.services.items.map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  to={`/services/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white transition duration-500 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-ink/5"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-display text-xl font-bold text-ink group-hover:text-copper">
                        {item.title}
                      </h2>
                      <ArrowUpRight
                        size={18}
                        className="mt-1 shrink-0 text-steel transition group-hover:text-copper"
                      />
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">{item.desc}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading eyebrow={t.principles.eyebrow} title={t.principles.title} center />
          </FadeIn>
          <Stagger className="mt-14 grid gap-8 md:grid-cols-3" stagger={0.12}>
            {t.principles.items.map((item, i) => (
              <StaggerItem key={item.title}>
                <div className="rounded-2xl border border-mist bg-snow p-8 transition duration-500 hover:-translate-y-1 hover:border-copper/30">
                  <p className="font-display text-4xl font-bold text-copper/30">0{i + 1}</p>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
