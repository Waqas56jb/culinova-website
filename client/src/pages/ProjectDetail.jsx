import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { FadeIn } from '../components/FadeIn'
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

  return (
    <>
      <PageHero image={item.image} eyebrow={item.category} title={item.title} subtitle={item.location} />

      <section className="bg-snow py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link
              to="/projects"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-copper sm:mb-8"
            >
              <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} />
              {t.nav.projects}
            </Link>

            <div className="overflow-hidden rounded-xl bg-white sm:rounded-2xl">
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
              />
            </div>

            <div className="mt-8 sm:mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                {item.category}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">{item.title}</h2>
              <p className="mt-1 text-sm text-steel-light">{item.location}</p>
              <p className="mt-5 text-base leading-relaxed text-steel sm:text-lg">{item.desc}</p>
            </div>

            {item.scope?.length > 0 && (
              <div className="mt-10 rounded-xl border border-mist bg-white p-5 sm:mt-12 sm:rounded-2xl sm:p-8">
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                  {t.projects.scopeLabel}
                </h3>
                <ul className="mt-5 space-y-3">
                  {item.scope.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm text-steel sm:text-base">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-copper" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.result && (
              <div className="mt-6 rounded-xl bg-ink p-5 text-white sm:mt-8 sm:rounded-2xl sm:p-8">
                <h3 className="font-display text-lg font-bold sm:text-xl">{t.projects.resultLabel}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">{item.result}</p>
              </div>
            )}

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
