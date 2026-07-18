import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { Stagger, StaggerItem } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <>
      <PageHero
        image={images.projectWorthTharawat}
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        subtitle={t.projects.subtitle}
      />

      <section className="bg-snow py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
            {t.projects.items.map((p) => (
              <StaggerItem key={p.slug}>
                <Link
                  to={`/projects/${p.slug}`}
                  className="group block overflow-hidden rounded-2xl bg-white transition duration-500 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-ink/5"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    {p.logo && (
                      <img
                        src={p.logo}
                        alt=""
                        className="mb-3 h-10 w-auto object-contain"
                        loading="lazy"
                      />
                    )}
                    <p className="text-xs font-semibold uppercase tracking-wider text-copper">{p.category}</p>
                    <h2 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-copper">
                      {p.title}
                    </h2>
                    <p className="mt-1 text-sm text-steel-light">{p.location}</p>
                    <p className="mt-3 text-sm leading-relaxed text-steel line-clamp-3">{p.desc}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
