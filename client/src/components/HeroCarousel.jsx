import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const VIDEOS = ['/1.mp4', '/2.mp4', '/3.mp4', '/4.mp4']

export default function HeroCarousel({ welcome, brand, title, subtitle, cta, secondary, onCta }) {
  const [active, setActive] = useState(() => Math.floor(Math.random() * VIDEOS.length))
  const [paused, setPaused] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setActive((i) => (i + 1) % VIDEOS.length), 6500)
    return () => clearInterval(id)
  }, [paused])

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [active])

  return (
    <section
      className="relative h-[100svh] max-h-[100svh] overflow-hidden bg-[#07090d]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid h-full lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* LEFT */}
        <div className="relative z-10 flex flex-col justify-center border-b border-white/5 px-5 pb-8 pt-20 sm:px-8 lg:border-b-0 lg:border-e lg:border-white/5 lg:px-10 lg:pb-10 lg:pt-24 xl:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_50%,rgba(184,115,51,0.14),transparent_55%)]" />

          <div className="relative max-w-xl">
            <motion.p
              className="font-hero text-[10px] font-semibold uppercase tracking-[0.38em] text-copper sm:text-[11px]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {welcome}
            </motion.p>

            <motion.h1
              className="mt-4 font-hero text-[clamp(2.8rem,6vw,5rem)] font-bold leading-[0.9] tracking-[-0.05em] text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              {brand}
            </motion.h1>

            <motion.div
              className="mt-5 h-px w-16 bg-gradient-to-r from-copper to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              style={{ transformOrigin: 'left' }}
            />

            <motion.p
              className="mt-5 font-hero text-base font-medium leading-snug text-white/85 sm:text-lg lg:text-xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.55 }}
            >
              {title}
            </motion.p>

            <motion.p
              className="mt-3 max-w-md text-sm leading-relaxed text-white/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              {subtitle}
            </motion.p>

            <motion.div
              className="mt-7 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <button
                type="button"
                onClick={onCta}
                className="group inline-flex items-center gap-2 bg-copper px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-copper-light hover:text-ink"
              >
                {cta}
                <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
              </button>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/85 transition hover:border-white/40 hover:bg-white/5"
              >
                {secondary}
                <ArrowUpRight size={14} />
              </Link>
            </motion.div>

            <div className="mt-9 flex items-center gap-4">
              {VIDEOS.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  className="group flex items-center gap-2"
                >
                  <span
                    className={`font-hero text-xs tracking-widest transition ${
                      i === active ? 'text-copper' : 'text-white/30 group-hover:text-white/60'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  {i === active && (
                    <motion.span layoutId="hero-line" className="h-px w-8 bg-copper" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — large frame */}
        <div className="relative min-h-[44vh] p-3 pt-[4.75rem] sm:p-4 sm:pt-20 lg:min-h-0 lg:p-4 lg:pt-20 lg:pe-4 lg:ps-0">
          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
            <AnimatePresence mode="sync">
              <motion.video
                key={VIDEOS[active]}
                ref={videoRef}
                src={VIDEOS[active]}
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/35 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2 sm:bottom-5">
              {VIDEOS.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Scene ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === active
                      ? 'h-2 w-7 bg-copper'
                      : 'h-2 w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="absolute inset-x-3 top-3 flex gap-1 sm:inset-x-4 sm:top-4">
              {VIDEOS.map((src, i) => (
                <div key={src} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
                  {i === active && (
                    <motion.div
                      key={`p-${active}`}
                      className="h-full rounded-full bg-copper"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: paused ? 0 : 6.5, ease: 'linear' }}
                    />
                  )}
                  {i < active && <div className="h-full w-full rounded-full bg-copper/50" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
