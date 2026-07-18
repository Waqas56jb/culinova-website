import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { FadeIn, Stagger, StaggerItem } from '../components/FadeIn'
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

      <section className="bg-snow py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <FadeIn>
            <img
              src={images.kitchen1}
              alt=""
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg leading-relaxed text-steel">{a.body}</p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {t.whoWeAre.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-white p-5">
                  <p className="font-display text-3xl font-bold text-copper">{s.value}</p>
                  <p className="mt-1 text-sm text-steel">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-8">
          <FadeIn>
            <img
              src={images.chef}
              alt={a.leadership.name}
              className="aspect-[3/4] w-full max-w-md rounded-2xl object-cover"
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionHeading eyebrow={a.leadership.eyebrow} title={a.leadership.name} />
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-copper">
              {a.leadership.role}
            </p>
            <p className="mt-6 text-base leading-relaxed text-steel">{a.leadership.bio}</p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-mist/40 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <FadeIn>
            <div className="h-full rounded-2xl bg-ink p-8 text-white sm:p-10">
              <h3 className="font-display text-2xl font-bold">{a.goal.title}</h3>
              <p className="mt-4 leading-relaxed text-white/70">{a.goal.body}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="h-full rounded-2xl bg-white p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-ink">{a.commitment.title}</h3>
              <p className="mt-4 leading-relaxed text-steel">{a.commitment.body}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-snow py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading eyebrow={t.whyChoose.eyebrow} title={t.whyChoose.title} center />
          </FadeIn>
          <Stagger className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {t.whyChoose.items.map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-3 rounded-xl bg-white p-5">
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
