import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

const directionOffset = {
  up: { y: 48, x: 0 },
  down: { y: -36, x: 0 },
  left: { x: 48, y: 0 },
  right: { x: -48, y: 0 },
  none: { x: 0, y: 0 },
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.75,
  y,
  x,
  scale = 1,
}) {
  const reduce = useReducedMotion()
  const offset = directionOffset[direction] || directionOffset.up
  const fromY = y ?? offset.y
  const fromX = x ?? offset.x

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: fromY, x: fromX, scale: scale === 1 ? 1 : scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -8% 0px' }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Image/media reveal: soft fade + scale settle inside overflow clip */
export function RevealImage({ children, className = '', delay = 0, direction = 'up' }) {
  const reduce = useReducedMotion()
  const offset = directionOffset[direction] || directionOffset.up

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0, y: offset.y * 0.6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export function Stagger({ children, className = '', stagger = 0.12, delay = 0 }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -6% 0px' }}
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
        hidden: { opacity: 0, y: offset.y * 0.7, x: offset.x * 0.7 },
        show: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: { duration: 0.65, ease },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
