import { Outlet, useLocation, useOutlet } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'

function AnimatedOutlet() {
  const location = useLocation()
  const outlet = useOutlet()
  const reduce = useReducedMotion()

  if (reduce) {
    return <Outlet />
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  const reduce = useReducedMotion()

  if (reduce) return null

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-copper"
      style={{ scaleX }}
    />
  )
}

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main className="w-full flex-1 overflow-x-hidden">
        <AnimatedOutlet />
      </main>
      <Footer />
    </div>
  )
}
