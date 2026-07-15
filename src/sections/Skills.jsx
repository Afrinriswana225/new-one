import { Suspense, lazy } from 'react'
import { usePortfolioDataContext } from '../context/PortfolioDataContext'
import { useIsMobile } from '../hooks/useIsMobile'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProgressBar from '../components/ProgressBar'

const SkillsRing = lazy(() => import('../three/SkillsRing'))

export default function Skills() {
  const { skillGroups, orbitIcons } = usePortfolioDataContext()
  const isMobile = useIsMobile()

  return (
    <section id="skills" className="relative py-32 md:py-40 px-6 md:px-10 bg-navy-900/40 overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 section-glow pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading eyebrow="Skills" title="A toolkit built for scale." className="mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Interactive orbiting ring — offset left, asymmetric against the bars on the right */}
          <Reveal delay={0.1} className="md:col-span-5 h-[360px] md:h-[420px] relative">
            {isMobile ? (
              <div className="flex flex-wrap gap-3 justify-center items-center h-full content-center">
                {orbitIcons.map((icon) => (
                  <span
                    key={icon}
                    className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-xs font-display text-slate-body"
                  >
                    {icon}
                  </span>
                ))}
              </div>
            ) : (
              <Suspense fallback={<div className="w-full h-full" />}>
                <SkillsRing />
              </Suspense>
            )}
          </Reveal>

          <div className="md:col-span-7 flex flex-col gap-12">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.group} delay={0.15 + gi * 0.1}>
                <h3 className="font-display text-lg text-electric-light mb-6 tracking-wide">
                  {group.group}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {group.skills.map((skill, si) => (
                    <ProgressBar key={skill.name} {...skill} delay={si * 0.08} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
