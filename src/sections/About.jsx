import { Suspense, lazy } from 'react'
import { usePortfolioDataContext } from '../context/PortfolioDataContext'
import { useIsMobile } from '../hooks/useIsMobile'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import StatCounter from '../components/StatCounter'

const TechSphere = lazy(() => import('../three/TechSphere'))

export default function About() {
  const { profile, stats } = usePortfolioDataContext()
  const isMobile = useIsMobile()

  return (
    <section id="about" className="relative py-32 md:py-40 px-6 md:px-10 overflow-hidden">
      {/* Background treatment */}
      <div className="absolute inset-0 dot-grid-bg opacity-60 pointer-events-none" />
      <div className="absolute inset-0 section-glow pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading eyebrow="About" title="Engineering with intention." className="mb-16" />

        {/* Asymmetric split: bio takes 6 cols, orbiting sphere takes 6 offset right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <Reveal delay={0.1} className="md:col-span-6 flex flex-col gap-8">
            <p className="text-body-muted text-lg leading-relaxed">{profile?.bio}</p>
            <p className="text-body-muted text-base leading-relaxed">
              [Based in {profile?.location}. Available for select freelance engagements and
              full-time roles where craft and performance are non-negotiable.]
            </p>

            {/* Stats grid with glass background */}
            <div className="grid grid-cols-2 gap-4 mt-4 p-6 glass-card rounded-2xl">
              {stats.map((stat) => (
                <StatCounter key={stat.label} {...stat} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="md:col-span-6 md:col-start-7 h-[380px] md:h-[460px] relative">
            {isMobile ? (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border border-electric-light/30 animate-spin-slow" />
              </div>
            ) : (
              <Suspense fallback={<div className="w-full h-full" />}>
                <TechSphere />
              </Suspense>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
