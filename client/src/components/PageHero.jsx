import { images } from '../data/images'

export function PageHero({ image, eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-[4.5rem]">
      <div className="relative min-h-[36vh] sm:min-h-[42vh] md:min-h-[48vh]">
        <img
          src={image || images.about}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/45" />
        <div className="relative mx-auto flex min-h-[36vh] max-w-7xl flex-col justify-end px-4 pb-10 pt-20 sm:min-h-[42vh] sm:px-6 sm:pb-14 sm:pt-24 md:min-h-[48vh] lg:px-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-copper-light sm:text-xs sm:tracking-[0.22em]">
            {eyebrow}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-[1.85rem] font-extrabold leading-tight text-white sm:mt-3 sm:text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm text-white/70 sm:mt-4 sm:text-base md:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
