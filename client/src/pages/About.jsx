import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, RevealImage, Stagger, StaggerItem } from '../components/FadeIn'
import { RevealCopy } from '../components/TextReveal'
import { SectionHeading } from '../components/SectionHeading'
import { PageHero } from '../components/PageHero'

export default function About() {
  const { t } = useLanguage()
  const a = t.about

  return (
    <>
      <PageHero
        image={images.about}
        eyebrow={a.eyebrow}
        title={a.title}
        subtitle={a.lead}
      />

      <section className="bg-snow py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <RevealImage className="rounded-xl sm:rounded-2xl">
            <img
              src={images.kitchen1}
              alt=""
              className="aspect-[4/3] w-full rounded-xl object-cover sm:rounded-2xl"
            />
          </RevealImage>
          <FadeIn delay={0.1}>
            <RevealCopy>
              <p className="text-base leading-relaxed text-steel sm:text-lg">{a.body}</p>
            </RevealCopy>
            <Stagger className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6" delay={0.1}>
              {t.whoWeAre.stats.map((s) => (
                <StaggerItem key={s.label}>
                  <div className="rounded-xl bg-white p-4 sm:rounded-2xl sm:p-5">
                    <p className="font-display text-2xl font-bold text-copper sm:text-3xl">{s.value}</p>
                    <p className="mt-1 text-xs text-steel sm:text-sm">{s.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-8">
          <RevealImage className="mx-auto max-w-sm rounded-xl sm:max-w-md sm:rounded-2xl lg:mx-0">
            <img
              src={images.chef}
              alt={a.leadership.name}
              className="aspect-[3/4] w-full rounded-xl object-cover sm:rounded-2xl"
            />
          </RevealImage>
          <FadeIn delay={0.1}>
            <SectionHeading eyebrow={a.leadership.eyebrow} title={a.leadership.name} />
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-copper">
              {a.leadership.role}
            </p>
            <p className="mt-6 text-base leading-relaxed text-steel">{a.leadership.bio}</p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-mist/40 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:gap-8 sm:px-6 md:grid-cols-2 lg:px-8">
          <FadeIn>
            <div className="h-full rounded-xl bg-ink p-6 text-white transition hover:-translate-y-1 sm:rounded-2xl sm:p-8 lg:p-10">
              <h3 className="font-display text-xl font-bold sm:text-2xl">{a.goal.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:mt-4 sm:text-base">{a.goal.body}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="h-full rounded-xl bg-white p-6 transition hover:-translate-y-1 sm:rounded-2xl sm:p-8 lg:p-10">
              <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{a.commitment.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel sm:mt-4 sm:text-base">{a.commitment.body}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-snow py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading eyebrow={t.whyChoose.eyebrow} title={t.whyChoose.title} center />
          </FadeIn>
          <Stagger className="mx-auto mt-8 grid max-w-4xl gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
            {t.whyChoose.items.map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-3 rounded-xl bg-white p-4 transition hover:-translate-y-0.5 sm:p-5">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-copper" />
                  <span className="text-sm text-steel">{item}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
