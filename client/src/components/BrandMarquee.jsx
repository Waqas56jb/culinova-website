import { useReducedMotion, motion } from 'framer-motion'
import { images } from '../data/images'

const logoClass =
  'h-9 w-auto max-w-[140px] object-contain mix-blend-multiply sm:h-11 sm:max-w-[160px] md:h-12'

function LogoRow({ logos, ariaHidden = false }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-12 px-6 sm:gap-16 sm:px-8 md:gap-20"
      aria-hidden={ariaHidden || undefined}
    >
      {logos.map((src, i) => (
        <li key={`${src}-${i}`} className="flex shrink-0 items-center justify-center">
          <img
            src={src}
            alt={ariaHidden ? '' : `Partner brand ${i + 1}`}
            className={logoClass}
            loading="lazy"
            decoding="async"
          />
        </li>
      ))}
    </ul>
  )
}

export default function BrandMarquee() {
  const reduce = useReducedMotion()
  const logos = images.brands

  return (
    <motion.section
      className="border-y border-mist/80 bg-white py-8 sm:py-10"
      aria-label="Brand partners"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16" />

        {reduce ? (
          <div className="flex flex-wrap items-center justify-center gap-10 px-6 py-2 sm:gap-14">
            {logos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Partner brand ${i + 1}`}
                className="h-9 w-auto max-w-[140px] object-contain mix-blend-multiply sm:h-11"
                loading="lazy"
              />
            ))}
          </div>
        ) : (
          <div className="brand-marquee-track flex w-max items-center hover:[animation-play-state:paused]">
            <LogoRow logos={logos} />
            <LogoRow logos={logos} ariaHidden />
          </div>
        )}
      </div>
    </motion.section>
  )
}
