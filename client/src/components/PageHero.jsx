import { motion, useReducedMotion } from 'framer-motion'
import { images } from '../data/images'
import { DrawLine, RevealWords, elegantEase } from './TextReveal'

export function PageHero({ image, eyebrow, title, subtitle }) {
  const reduce = useReducedMotion()

  const text = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.14, delayChildren: 0.2 },
    },
  }

  const clip = {
    hidden: reduce ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 },
    show: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.95, ease: elegantEase },
    },
  }

  const fadeBlur = {
    hidden: reduce
      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
      : { opacity: 0, y: 22, filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: elegantEase },
    },
  }

  return (
    <section className="relative overflow-hidden pt-16 sm:pt-[4.5rem]">
      <div className="relative min-h-[36vh] sm:min-h-[42vh] md:min-h-[48vh]">
        <motion.img
          src={image || images.about}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduce ? false : { scale: 1.12, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: elegantEase }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/45" />
        <motion.div
          className="relative mx-auto flex min-h-[36vh] max-w-7xl flex-col justify-end px-4 pb-10 pt-20 sm:min-h-[42vh] sm:px-6 sm:pb-14 sm:pt-24 md:min-h-[48vh] lg:px-8"
          initial="hidden"
          animate="show"
          variants={text}
        >
          {eyebrow && (
            <div className="overflow-hidden">
              <motion.p
                variants={clip}
                className="text-[10px] font-semibold uppercase tracking-[0.2em] text-copper-light sm:text-xs sm:tracking-[0.22em]"
              >
                {eyebrow}
              </motion.p>
            </div>
          )}

          <h1 className="mt-2 max-w-3xl font-display text-[1.85rem] font-extrabold leading-tight text-white sm:mt-3 sm:text-4xl md:text-5xl lg:text-6xl">
            {reduce ? title : <RevealWords text={title} delay={0.15} />}
          </h1>

          {subtitle && (
            <motion.p
              variants={fadeBlur}
              className="mt-3 max-w-2xl text-sm text-white/70 sm:mt-4 sm:text-base md:text-lg"
            >
              {subtitle}
            </motion.p>
          )}

          <DrawLine className="mt-5 w-16 sm:mt-6 sm:w-20" delay={0.45} light />
        </motion.div>
      </div>
    </section>
  )
}
