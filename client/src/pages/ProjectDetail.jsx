import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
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

      <section className="bg-snow py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link
              to="/projects"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-copper"
            >
              <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} />
              {t.nav.projects}
            </Link>
            <img src={item.image} alt={item.title} className="aspect-[16/9] w-full rounded-2xl object-cover" />
            <p className="mt-10 text-lg leading-relaxed text-steel">{item.desc}</p>
            <p className="mt-6 text-base leading-relaxed text-steel">{t.whoWeAre.body}</p>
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
