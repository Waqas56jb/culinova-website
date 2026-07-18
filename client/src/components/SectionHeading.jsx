import { motion, useReducedMotion } from 'framer-motion'
import { DrawLine, RevealWords, elegantEase } from './TextReveal'

export function SectionHeading({ eyebrow, title, subtitle, light = false, center = false }) {
  const reduce = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.14, delayChildren: 0.05 },
    },
  }

  const fadeBlur = {
    hidden: reduce
      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
      : { opacity: 0, y: 20, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: elegantEase },
    },
  }

  const clip = {
    hidden: reduce ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 },
    show: {
      y: '0%',
      opacity: 1,
      transition: { duration: 0.9, ease: elegantEase },
    },
  }

  return (
    <motion.div
      className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.45 }}
      variants={container}
    >
      {eyebrow && (
        <div className={`mb-2 overflow-hidden sm:mb-3 ${center ? 'mx-auto' : ''}`}>
          <motion.p
            variants={clip}
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs sm:tracking-[0.22em] ${
              light ? 'text-copper-light' : 'text-copper'
            }`}
          >
            {eyebrow}
          </motion.p>
        </div>
      )}

      <h2
        className={`font-display text-[1.65rem] font-bold tracking-tight text-balance sm:text-3xl md:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {reduce ? (
          title
        ) : (
          <RevealWords text={title} className="inline" delay={0.08} />
        )}
      </h2>

      <DrawLine
        className={`mt-4 w-14 sm:mt-5 sm:w-16 ${center ? 'mx-auto' : ''}`}
        delay={0.28}
        light={light}
      />

      {subtitle && (
        <motion.p
          variants={fadeBlur}
          className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg ${
            light ? 'text-white/70' : 'text-steel'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
