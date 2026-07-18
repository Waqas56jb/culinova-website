import { images } from '../data/images'

export function PageHero({ image, eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-[4.5rem]">
      <div className="relative min-h-[42vh] sm:min-h-[48vh]">
        <img src={image || images.about} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/65 to-ink/40" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-24 sm:min-h-[48vh] sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper-light">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">{subtitle}</p>}
        </div>
      </div>
    </section>
  )
}
