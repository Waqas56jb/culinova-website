import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { images } from '../data/images'
import { Stagger, StaggerItem } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'

export default function Blog() {
  const { t } = useLanguage()
  const b = t.blog

  return (
    <>
      <PageHero image={images.blog1} eyebrow={b.eyebrow} title={b.title} subtitle={b.subtitle} />

      <section className="bg-snow py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
            {b.posts.map((post) => (
              <StaggerItem key={post.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white transition duration-500 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-ink/5">
                  <Link to={`/blog/${post.slug}`} className="aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <time className="text-xs font-medium text-steel-light">{post.date}</time>
                    <h2 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-copper">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">{post.excerpt}</p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="mt-5 text-sm font-semibold text-copper hover:text-copper-dark"
                    >
                      {b.readMore} →
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
