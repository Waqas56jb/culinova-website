import { motion, useReducedMotion } from 'framer-motion'

export const elegantEase = [0.16, 1, 0.3, 1]

/** Clip-mask line reveal — text rises into view (editorial / luxury feel) */
export function RevealLine({
  children,
  className = '',
  delay = 0,
  duration = 0.95,
  once = true,
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className={`overflow-hidden ${className}`.trim()}>
      <motion.div
        className="block will-change-transform"
        initial={{ y: '110%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once, amount: 0.6 }}
        transition={{ duration, delay, ease: elegantEase }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/** Fade + soft blur settle — for body copy / subtitles */
export function RevealCopy({ children, className = '', delay = 0, duration = 0.9 }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, delay, ease: elegantEase }}
    >
      {children}
    </motion.div>
  )
}

/** Copper accent line that draws from left */
export function DrawLine({ className = '', delay = 0, light = false }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={`h-px origin-left ${light ? 'bg-copper-light' : 'bg-copper'} ${className}`}
      initial={reduce ? false : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, delay, ease: elegantEase }}
    />
  )
}

/** Word-by-word stagger for headlines */
export function RevealWords({ text, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  const words = String(text).split(/\s+/).filter(Boolean)

  if (reduce) {
    return <span className={className}>{text}</span>
  }

  if (words.length <= 1) {
    return (
      <span className={`inline-block overflow-hidden align-bottom ${className}`}>
        <motion.span
          className="inline-block will-change-transform"
          initial={{ y: '115%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay, ease: elegantEase }}
        >
          {text}
        </motion.span>
      </span>
    )
  }

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '115%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.75,
              delay: delay + i * 0.07,
              ease: elegantEase,
            }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
