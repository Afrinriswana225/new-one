import Reveal from './Reveal'

// Consistent section heading: small blue eyebrow label + oversized display title.
export default function SectionHeading({ eyebrow, title, align = 'left', className = '' }) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto max-w-3xl' : 'items-start text-left'

  return (
    <Reveal className={`flex flex-col gap-4 ${alignClass} ${className}`}>
      <div className="flex items-center gap-3">
        {align !== 'center' && (
          <span className="w-6 h-[2px] rounded-full" style={{ background: 'linear-gradient(90deg, #2563EB, #38BDF8)' }} />
        )}
        <span className="font-display text-xs md:text-sm tracking-[0.3em] uppercase text-electric-light">
          {eyebrow}
        </span>
      </div>
      <h2 className="section-heading text-4xl md:text-6xl leading-[1.05] text-[color:var(--text-primary)]">
        {title}
      </h2>
    </Reveal>
  )
}

