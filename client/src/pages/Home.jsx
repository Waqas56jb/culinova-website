import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, Stagger, StaggerItem } from '../components/FadeIn'
import { SectionHeading } from '../components/SectionHeading'
import { useState } from 'react'
import AppointmentModal from '../components/AppointmentModal'

export default function Home() {
  const { t } = useLanguage()
  const [modal, setModal] = useState(false)

  return (
    <>
      {/* Hero — full bleed */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <motion.img
          src={images.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/55 to-ink/85" />
        <div className="absolute inset-0 bg-noise opacity-40" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 sm:pb-28 lg:px-8">
          <motion.p
            className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-copper-light"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {t.hero.welcome}
          </motion.p>
          <motion.h1
            className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white text-balance sm:text-5xl lg:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            {t.brand}
          </motion.h1>
          <motion.p
            className="mt-5 max-w-2xl text-lg text-white/80 sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.65 }}
          >
            {t.hero.title}
          </motion.p>
          <motion.p
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.6 }}
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.55 }}
          >
            <button
              type="button"
              onClick={() => setModal(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-copper px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-copper-light hover:text-ink"
            >
              {t.hero.cta}
              <ArrowRight size={16} />
            </button>
            <Link
              to="/services"
              className="inline-flex items-center rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t.hero.secondary}
            </Link>
          </motion.div>
        </div>
      </section>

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
                className="rounded-lg bg-copper px-6 py-3.5 text-sm font-semibold text-white hover:bg-copper-light hover:text-ink"
              >
                {t.cta.button}
              </button>
              <Link
                to="/contact"
                className="rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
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
