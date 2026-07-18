import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

const directionOffset = {
  up: { y: 56, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 56, y: 0 },
  right: { x: -56, y: 0 },
  none: { x: 0, y: 0 },
}

const defaultViewport = { once: true, amount: 0.18, margin: '0px 0px -10% 0px' }

export function FadeIn({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.8,
  y,
  x,
  scale,
}) {
  const reduce = useReducedMotion()
  const offset = directionOffset[direction] || directionOffset.up
  const fromY = y ?? offset.y
  const fromX = x ?? offset.x
  const fromScale = scale ?? 1

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: fromY, x: fromX, scale: fromScale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={defaultViewport}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Full-width section wrapper — fades the whole block in as you scroll */
export function SectionReveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <section className={className}>{children}</section>
  }

  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.85, delay, ease }}
    >
      {children}
    </motion.section>
  )
}

export function RevealImage({ children, className = '', delay = 0, direction = 'up' }) {
  const reduce = useReducedMotion()
  const offset = directionOffset[direction] || directionOffset.up

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0, y: offset.y * 0.55 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={defaultViewport}
      transition={{ duration: 0.85, delay, ease }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={defaultViewport}
        transition={{ duration: 1.15, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export function Stagger({ children, className = '', stagger = 0.11, delay = 0 }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={defaultViewport}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', direction = 'up' }) {
  const offset = directionOffset[direction] || directionOffset.up

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: offset.y * 0.65, x: offset.x * 0.65 },
        show: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: { duration: 0.7, ease },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
