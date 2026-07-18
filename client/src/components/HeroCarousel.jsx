import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const VIDEOS = ['/1.mp4', '/2.mp4', '/3.mp4', '/4.mp4']
const SLIDE_MS = 6500
const ease = [0.16, 1, 0.3, 1]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.12 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease },
  },
}

const clipUp = {
  hidden: { y: '115%', opacity: 0 },
  show: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.95, ease },
  },
}

const lineDraw = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.9, ease },
  },
}

export default function HeroCarousel({ welcome, brand, title, subtitle, cta, secondary, onCta }) {
  // Always start on first video so HTML preload hits the playing source
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const videoRefs = useRef([])
  const warmedRef = useRef(false)
  const reduce = useReducedMotion()

  const playActive = useCallback((index) => {
    videoRefs.current.forEach((el, i) => {
      if (!el) return
      if (i === index) {
        el.muted = true
        const p = el.play()
        if (p) p.catch(() => {})
      } else {
        el.pause()
        if (el.readyState >= 2 && el.currentTime > 0.5) {
          try {
            el.currentTime = 0
          } catch {
            /* ignore seek errors while buffering */
          }
        }
      }
    })
  }, [])

  useEffect(() => {
    VIDEOS.forEach((src, i) => {
      if (i === 0) return
      const link = document.createElement('link')
      link.rel = 'prefetch'
      link.as = 'video'
      link.href = src
      document.head.appendChild(link)
    })
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => {
      setActive((i) => (i + 1) % VIDEOS.length)
    }, SLIDE_MS)
    return () => clearInterval(id)
  }, [paused])

  useEffect(() => {
    playActive(active)
  }, [active, playActive])

  const onFirstReady = useCallback(() => {
    setReady(true)
    if (warmedRef.current) return
    warmedRef.current = true
    videoRefs.current.forEach((el, i) => {
      if (!el || i === 0) return
      el.preload = 'auto'
      el.load()
    })
  }, [])

  const brandLetters = String(brand || '').split('')

  return (
    <section
      className="relative min-h-[100svh] overflow-hidden bg-[#07090d] lg:h-[100svh] lg:max-h-[100svh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Kitchen photo + lighter dark wash so image stays visible */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <img
          src="/image.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#07090d]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090d]/70 via-[#07090d]/35 to-[#07090d]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/55 via-transparent to-[#07090d]/30" />
      </div>

      <div className="relative z-10 grid min-h-[100svh] lg:h-full lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="relative order-1 h-[46svh] min-h-[260px] p-3 pt-[4.25rem] sm:h-[50svh] sm:p-4 sm:pt-[4.75rem] lg:order-2 lg:h-auto lg:min-h-0 lg:p-4 lg:pt-20 lg:pe-4 lg:ps-0">
          <motion.div
            className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0c1219] shadow-[0_16px_50px_rgba(0,0,0,0.35)]"
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease }}
          >
            {/* Keep all videos mounted so they stay buffered — no remount/reload on slide change */}
            {VIDEOS.map((src, i) => (
              <video
                key={src}
                ref={(el) => {
                  videoRefs.current[i] = el
                }}
                src={src}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  i === active && ready ? 'opacity-100' : 'opacity-0'
                }`}
                muted
                loop
                playsInline
                autoPlay={i === 0}
                preload={i === 0 ? 'auto' : 'metadata'}
                onCanPlay={i === 0 ? onFirstReady : undefined}
                onLoadedData={i === 0 ? onFirstReady : undefined}
              />
            ))}

            {!ready && (
              <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-ink via-ink-soft to-ink" />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#07090d]/40 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 sm:bottom-4">
              {VIDEOS.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Scene ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'h-2 w-7 bg-copper' : 'h-2 w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="absolute inset-x-3 top-3 flex gap-1 sm:inset-x-4 sm:top-4">
              {VIDEOS.map((src, i) => (
                <div key={src} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
                  {i === active && ready && (
                    <motion.div
                      key={`p-${active}-${paused ? 'p' : 'r'}`}
                      className="h-full rounded-full bg-copper"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: paused ? 0 : SLIDE_MS / 1000, ease: 'linear' }}
                    />
                  )}
                  {i < active && <div className="h-full w-full rounded-full bg-copper/50" />}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative order-2 z-10 flex flex-col justify-center border-b border-white/5 px-4 py-8 sm:px-6 sm:py-10 lg:order-1 lg:border-b-0 lg:border-e lg:border-white/10 lg:px-10 lg:py-10 lg:pt-24 xl:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_50%,rgba(184,115,51,0.12),transparent_55%)]" />

          <motion.div
            className="relative max-w-xl"
            initial="hidden"
            animate="show"
            variants={reduce ? undefined : container}
          >
            <div className="overflow-hidden">
              <motion.p
                className="font-hero text-[10px] font-semibold uppercase tracking-[0.28em] text-copper sm:tracking-[0.38em] sm:text-[11px]"
                variants={reduce ? undefined : clipUp}
              >
                {welcome}
              </motion.p>
            </div>

            <h1 className="mt-3 font-hero text-[clamp(2.4rem,9vw,5rem)] font-bold leading-[0.9] tracking-[-0.05em] text-white sm:mt-4">
              <span className="sr-only">{brand}</span>
              <span aria-hidden className="flex flex-wrap">
                {brandLetters.map((char, i) => (
                  <span key={`${char}-${i}`} className="inline-block overflow-hidden">
                    <motion.span
                      className="inline-block will-change-transform"
                      initial={reduce ? false : { y: '120%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.2 + i * 0.035,
                        ease,
                      }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.div
              className="mt-4 h-px w-14 origin-left bg-gradient-to-r from-copper to-transparent sm:mt-5 sm:w-16"
              variants={reduce ? undefined : lineDraw}
            />

            <div className="mt-4 overflow-hidden sm:mt-5">
              <motion.p
                className="font-hero text-[0.95rem] font-medium leading-snug text-white/85 sm:text-lg lg:text-xl"
                variants={reduce ? undefined : clipUp}
              >
                {title}
              </motion.p>
            </div>

            <motion.p
              className="mt-3 max-w-md text-sm leading-relaxed text-white/50"
              variants={reduce ? undefined : fadeUp}
            >
              {subtitle}
            </motion.p>

            <motion.div
              className="mt-6 flex flex-wrap gap-2.5 sm:mt-7 sm:gap-3"
              variants={reduce ? undefined : fadeUp}
            >
              <button
                type="button"
                onClick={onCta}
                className="group inline-flex items-center gap-2 bg-copper px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-copper-light hover:text-ink sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
              >
                {cta}
                <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
              </button>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 transition hover:border-white/40 hover:bg-white/5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
              >
                {secondary}
                <ArrowUpRight size={14} />
              </Link>
            </motion.div>

            <motion.div
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-9"
              variants={reduce ? undefined : fadeUp}
            >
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
                  {i === active && <span className="hidden h-px w-8 bg-copper sm:block" />}
                </button>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
