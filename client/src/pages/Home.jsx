import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, Stagger, StaggerItem } from '../components/FadeIn'
import { SectionHeading } from '../components/SectionHeading'
import { useState } from 'react'
import AppointmentModal from '../components/AppointmentModal'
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

      {/* Who We Are */}
      <section className="relative overflow-hidden bg-snow py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={images.culinovaSite}
                alt="Culinova professional kitchen"
                className="aspect-[4/3] w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = images.about
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionHeading eyebrow={t.whoWeAre.eyebrow} title={t.whoWeAre.title} />
            <p className="mt-6 text-base leading-relaxed text-steel sm:text-lg">{t.whoWeAre.body}</p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {t.whoWeAre.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-bold text-copper sm:text-4xl">{s.value}</p>
                  <p className="mt-1 text-sm text-steel">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow={t.services.eyebrow}
              title={t.services.title}
              subtitle={t.services.subtitle}
              center
            />
          </FadeIn>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  to={`/services/${item.slug}`}
                  className="group block overflow-hidden rounded-2xl bg-snow transition hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-ink group-hover:text-copper">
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
      <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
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
          <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
            {t.principles.items.map((item, i) => (
              <StaggerItem key={item.title}>
                <div className="border-t border-copper/50 pt-6">
                  <p className="font-display text-5xl font-bold text-copper/40">0{i + 1}</p>
                  <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-snow py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <FadeIn>
            <SectionHeading eyebrow={t.whyChoose.eyebrow} title={t.whyChoose.title} />
            <ul className="mt-8 space-y-4">
              {t.whyChoose.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-copper" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="grid grid-cols-2 gap-3">
              {[images.kitchen2, images.laundry, images.equipment, images.kitchen4].map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className={`aspect-square w-full rounded-2xl object-cover ${i % 2 === 1 ? 'mt-8' : ''}`}
                  loading="lazy"
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} center />
          </FadeIn>
          <Stagger className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step) => (
              <StaggerItem key={step.step}>
                <p className="font-display text-sm font-bold tracking-[0.2em] text-copper">{step.step}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{step.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Projects preview */}
      <section className="bg-mist/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={t.projects.eyebrow}
              title={t.projects.title}
              subtitle={t.projects.subtitle}
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-copper hover:text-copper-dark"
            >
              {t.projects.viewAll}
              <ArrowRight size={16} />
            </Link>
          </FadeIn>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.projects.items.slice(0, 6).map((p) => (
              <StaggerItem key={p.slug}>
                <Link to={`/projects/${p.slug}`} className="group relative block overflow-hidden rounded-2xl">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-copper-light">
                      {p.category}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">{p.title}</h3>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <img src={images.heroAlt} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <FadeIn>
            <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">{t.cta.title}</h2>
            <p className="mt-4 text-white/70">{t.cta.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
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
