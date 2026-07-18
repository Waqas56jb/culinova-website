export function SectionHeading({ eyebrow, title, subtitle, light = false, center = false }) {
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      {eyebrow && (
        <p
          className={`mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] sm:mb-3 sm:text-xs sm:tracking-[0.22em] ${
            light ? 'text-copper-light' : 'text-copper'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-[1.65rem] font-bold tracking-tight text-balance sm:text-3xl md:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg ${
            light ? 'text-white/70' : 'text-steel'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
