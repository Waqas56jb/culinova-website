import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { FadeIn, RevealImage, Stagger, StaggerItem } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, isRtl } = useLanguage()
  const item = t.projects.items.find((p) => p.slug === slug)

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-40 text-center">
        <p className="text-steel">Project not found.</p>
        <Link to="/projects" className="mt-4 inline-block text-copper">
          ← {t.nav.projects}
        </Link>
      </div>
    )
  }

  const scopeLabel = item.logo
    ? t.projects.contributionsLabel || t.projects.scopeLabel
    : t.projects.scopeLabel

  const gallery = item.gallery?.length ? item.gallery : null

  return (
    <>
      <PageHero image={item.image} eyebrow={item.category} title={item.title} subtitle={item.location} />

      <section className="bg-snow py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link
              to="/projects"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-copper sm:mb-8"
            >
              <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} />
              {t.nav.projects}
            </Link>
          </FadeIn>

          <div className="overflow-hidden rounded-2xl border border-mist bg-white shadow-sm">
            <div className="grid lg:grid-cols-2">
              <FadeIn direction="right" className="relative flex flex-col justify-center bg-snow px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="relative">
                  {item.logo && (
                    <img
                      src={item.logo}
                      alt={`${item.title} logo`}
                      className="mb-5 h-16 w-auto object-contain sm:h-20"
                    />
                  )}
                  <h2 className="font-display text-3xl font-bold text-copper sm:text-4xl">{item.title}</h2>
                  <p className="mt-2 text-sm font-semibold text-ink sm:text-base">{item.location}</p>
                  <p className="mt-5 text-sm leading-relaxed text-steel sm:text-base">{item.desc}</p>

                  {item.scope?.length > 0 && (
                    <div className="mt-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                        {scopeLabel}
                      </p>
                      <Stagger className="mt-4 space-y-3" delay={0.15}>
                        {item.scope.map((line) => (
                          <StaggerItem key={line}>
                            <div className="flex items-start gap-3 text-sm text-ink sm:text-[15px]">
                              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-copper text-white">
                                <ArrowRight size={12} className={isRtl ? 'rotate-180' : ''} />
                              </span>
                              <span>{line}</span>
                            </div>
                          </StaggerItem>
                        ))}
                      </Stagger>
                    </div>
                  )}

                  {item.result && (
                    <FadeIn delay={0.2}>
                      <p className="mt-8 border-t border-mist pt-6 text-sm leading-relaxed text-steel sm:text-base">
                        {item.result}
                      </p>
                    </FadeIn>
                  )}
                </div>
              </FadeIn>

              {gallery ? (
                <div className="grid gap-2 bg-mist/40 p-2 sm:gap-2.5 sm:p-2.5">
                  <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                    <RevealImage className="rounded-lg sm:rounded-xl" delay={0.05}>
                      <img
                        src={gallery[0]}
                        alt={`${item.title} 1`}
                        className="aspect-[3/4] w-full rounded-lg object-cover sm:rounded-xl"
                      />
                    </RevealImage>
                    <RevealImage className="rounded-lg sm:rounded-xl" delay={0.15}>
                      <img
                        src={gallery[1]}
                        alt={`${item.title} 2`}
                        className="aspect-[3/4] w-full rounded-lg object-cover sm:rounded-xl"
                      />
                    </RevealImage>
                  </div>
                  <RevealImage className="rounded-lg sm:rounded-xl" delay={0.25}>
                    <img
                      src={gallery[2] || gallery[0]}
                      alt={`${item.title} 3`}
                      className="aspect-[16/9] w-full rounded-lg object-cover sm:rounded-xl"
                    />
                  </RevealImage>
                </div>
              ) : (
                <RevealImage direction="left" className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </RevealImage>
              )}
            </div>
          </div>

          <FadeIn delay={0.15}>
            <Link
              to="/contact"
              className="mt-10 inline-flex rounded-lg bg-copper px-6 py-3.5 text-sm font-semibold text-white hover:bg-copper-dark"
            >
              {t.cta.contact}
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
