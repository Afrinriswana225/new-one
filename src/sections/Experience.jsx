import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { usePortfolioDataContext } from '../context/PortfolioDataContext'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

export default function Experience() {
  const { experience } = usePortfolioDataContext()
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  })

  // The vertical accent line "draws" itself downward as the section scrolls into view
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="experience" className="relative py-32 md:py-40 px-6 md:px-10 bg-navy-900/40 overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 section-glow pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading eyebrow="Experience" title="A track record of shipping." className="mb-16" />

        <div ref={containerRef} className="relative pl-10 md:pl-16">
          {/* Static track + animated draw-in line */}
          <div className="absolute left-[7px] md:left-[15px] top-0 bottom-0 w-[2px] bg-white/10" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[7px] md:left-[15px] top-0 w-[2px] timeline-line shadow-glow-sm"
          />

          <div className="flex flex-col gap-16">
            {experience.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.1} className="relative">
                {/* Milestone node — glowing ring on outer, solid fill inner */}
                <span className="absolute -left-10 md:-left-16 top-1.5 w-4 h-4 rounded-full border-2 border-electric-light shadow-glow-md"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #38BDF8)' }}
                />

                <div className="flex flex-col gap-2 p-6 glass-card rounded-2xl">
                  <span className="font-display text-xs tracking-[0.25em] uppercase text-electric-light">
                    {item.date}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl text-[color:var(--text-primary)]">
                    {item.role} <span className="text-body-muted font-normal">· {item.company}</span>
                  </h3>
                  <p className="text-body-muted leading-relaxed max-w-2xl">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
