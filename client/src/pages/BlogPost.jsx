import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { FadeIn, RevealImage } from '../components/FadeIn'
import { PageHero } from '../components/PageHero'

export default function BlogPost() {
  const { slug } = useParams()
  const { t, isRtl } = useLanguage()
  const post = t.blog.posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-40 text-center">
        <p className="text-steel">Post not found.</p>
        <Link to="/blog" className="mt-4 inline-block text-copper">
          ← {t.nav.blog}
        </Link>
      </div>
    )
  }

  return (
    <>
      <PageHero image={post.image} eyebrow={t.blog.eyebrow} title={post.title} subtitle={post.date} />

      <article className="bg-snow py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link
              to="/blog"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-steel hover:text-copper"
            >
              <ArrowLeft size={16} className={isRtl ? 'rotate-180' : ''} />
              {t.nav.blog}
            </Link>
          </FadeIn>

          <RevealImage className="rounded-2xl" delay={0.08}>
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </RevealImage>

          <FadeIn delay={0.15}>
            <div className="prose prose-lg mt-10 max-w-none">
              <p className="text-lg leading-relaxed text-steel">{post.body}</p>
            </div>
          </FadeIn>
        </div>
      </article>
    </>
  )
}
