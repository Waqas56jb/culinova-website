import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, RevealImage, Stagger, StaggerItem } from '../components/FadeIn'
import { RevealCopy } from '../components/TextReveal'
import { SectionHeading } from '../components/SectionHeading'
import { useState } from 'react'
import AppointmentModal from '../components/AppointmentModal'
import BrandMarquee from '../components/BrandMarquee'
import HeroCarousel from '../components/HeroCarousel'

export default function Home() {
  const { t } = useLanguage()
  const [modal, setModal] = useState(false)

  return (
    <>
      <HeroCarousel
        welcome={t.hero.welcome}
        brand={t.brand}
        title={t.hero.title}
        subtitle={t.hero.subtitle}
        cta={t.hero.cta}
        secondary={t.hero.secondary}
        onCta={() => setModal(true)}
      />

      <BrandMarquee />

      {/* Who We Are */}
      <section className="relative overflow-hidden bg-snow py-14 sm:py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
          <RevealImage className="rounded-xl sm:rounded-2xl">
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl">
              <img
                src={images.culinovaSite}
                alt="Culinova professional kitchen"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            </div>
          </RevealImage>
          <div>
            <FadeIn>
              <SectionHeading eyebrow={t.whoWeAre.eyebrow} title={t.whoWeAre.title} />
            </FadeIn>
            <RevealCopy delay={0.15} className="mt-4 sm:mt-6">
              <p className="text-sm leading-relaxed text-steel sm:text-base lg:text-lg">
                {t.whoWeAre.body}
              </p>
            </RevealCopy>
            <Stagger className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6" delay={0.18}>
              {t.whoWeAre.stats.map((s) => (
                <StaggerItem key={s.label}>
                  <p className="font-display text-2xl font-bold text-copper sm:text-3xl lg:text-4xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-steel sm:text-sm">{s.label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow={t.services.eyebrow}
              title={t.services.title}
              subtitle={t.services.subtitle}
              center
            />
          </FadeIn>
          <Stagger className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3" stagger={0.1}>
            {t.services.items.map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  to={`/services/${item.slug}`}
                  className="group block overflow-hidden rounded-xl bg-snow transition hover:-translate-y-1 sm:rounded-2xl"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3 className="font-display text-lg font-bold text-ink group-hover:text-copper sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{item.desc}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Principles */}
      <section className="relative overflow-hidden bg-ink py-14 text-white sm:py-20 lg:py-28">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${images.stainless})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow={t.principles.eyebrow}
              title={t.principles.title}
              light
              center
            />
          </FadeIn>
          <Stagger className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-3" stagger={0.14}>
            {t.principles.items.map((item, i) => (
              <StaggerItem key={item.title}>
                <div className="border-t border-copper/50 pt-5 sm:pt-6">
                  <p className="font-display text-4xl font-bold text-copper/40 sm:text-5xl">0{i + 1}</p>
                  <h3 className="mt-3 font-display text-lg font-bold sm:mt-4 sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65 sm:mt-3">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-snow py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <FadeIn>
              <SectionHeading eyebrow={t.whyChoose.eyebrow} title={t.whyChoose.title} />
            </FadeIn>
            <Stagger className="mt-6 space-y-3 sm:mt-8 sm:space-y-4" delay={0.1}>
              {t.whyChoose.items.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-start gap-3 text-sm text-steel sm:text-base">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-copper" />
                    <span>{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Stagger className="grid grid-cols-2 gap-2 sm:gap-3" stagger={0.1}>
            {[images.kitchen2, images.laundry, images.equipment, images.kitchen4].map((src, i) => (
              <StaggerItem key={src} className={i % 2 === 1 ? 'sm:mt-8' : ''}>
                <div className="overflow-hidden rounded-xl sm:rounded-2xl">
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
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} center />
          </FadeIn>
          <Stagger className="mt-10 grid gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4" stagger={0.12}>
            {t.process.steps.map((step) => (
              <StaggerItem key={step.step}>
                <p className="font-display text-sm font-bold tracking-[0.2em] text-copper">{step.step}</p>
                <h3 className="mt-2 font-display text-base font-bold text-ink sm:mt-3 sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{step.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Projects preview */}
      <section className="bg-mist/50 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:gap-6">
            <SectionHeading
              eyebrow={t.projects.eyebrow}
              title={t.projects.title}
              subtitle={t.projects.subtitle}
            />
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-copper hover:text-copper-dark"
            >
              {t.projects.viewAll}
              <ArrowRight size={16} />
            </Link>
          </FadeIn>
          <Stagger className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3" stagger={0.1}>
            {t.projects.items.slice(0, 6).map((p) => (
              <StaggerItem key={p.slug}>
                <Link
                  to={`/projects/${p.slug}`}
                  className="group relative block overflow-hidden rounded-xl sm:rounded-2xl"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-copper-light sm:text-xs">
                      {p.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <img src={images.heroAlt} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <FadeIn>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-5xl">
              {t.cta.title}
            </h2>
            <p className="mt-3 text-sm text-white/70 sm:mt-4 sm:text-base">{t.cta.body}</p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => setModal(true)}
                className="rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(184,115,51,0.35)] hover:bg-copper-light hover:text-ink"
              >
                {t.cta.button}
              </button>
              <Link
                to="/contact"
                className="rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
              >
                {t.cta.contact}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <AppointmentModal open={modal} onClose={() => setModal(false)} />
    </>
  )
}
