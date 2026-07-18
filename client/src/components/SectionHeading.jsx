import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export function SectionHeading({ eyebrow, title, subtitle, light = false, center = false }) {
  const reduce = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1 },
    },
  }

  const item = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease },
    },
  }

  return (
    <motion.div
      className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={container}
    >
      {eyebrow && (
        <motion.p
          variants={item}
          className={`mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] sm:mb-3 sm:text-xs sm:tracking-[0.22em] ${
            light ? 'text-copper-light' : 'text-copper'
          }`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={item}
        className={`font-display text-[1.65rem] font-bold tracking-tight text-balance sm:text-3xl md:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={item}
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
