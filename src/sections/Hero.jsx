import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { usePortfolioDataContext } from '../context/PortfolioDataContext'
import { useTypewriter } from '../hooks/useTypewriter'
import { useIsMobile } from '../hooks/useIsMobile'
import MagneticButton from '../components/MagneticButton'
import HeroFallback from '../components/HeroFallback'

const HeroScene = lazy(() => import('../three/HeroScene'))

export default function Hero() {
  const { profile } = usePortfolioDataContext()
  const typedTitle = useTypewriter(profile?.titles ?? [])
  const isMobile = useIsMobile()

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center overflow-hidden">
      {/* Deep space background */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #020817 0%, #060F26 50%, #020817 100%)' }} />

      {/* Ambient radial glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[700px] h-[700px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 65%)', filter: 'blur(80px)' }}
        />
        <div
          className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 65%)', filter: 'blur(100px)' }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 65%)', filter: 'blur(80px)' }}
        />
      </div>

      {/* 3D scene */}
      <div className="absolute inset-0">
        {isMobile ? (
          <HeroFallback />
        ) : (
          <Suspense fallback={<HeroFallback />}>
            <HeroScene />
          </Suspense>
        )}
      </div>

      {/* Vignette fades */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-950 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 pt-24 pb-16">
        <div className="md:col-span-8 lg:col-span-7 flex flex-col gap-7">

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-display tracking-[0.3em] uppercase"
              style={{
                borderColor: 'rgba(56,189,248,0.35)',
                background: 'rgba(56,189,248,0.06)',
                color: '#38BDF8',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-electric-light animate-pulse" />
              Portfolio / 2026
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.92] gradient-text"
          >
            {profile?.name}
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex items-center gap-3"
          >
            <div className="accent-line w-8 flex-shrink-0" />
            <span className="font-display text-xl md:text-2xl text-white">
              <span className="text-electric-light font-semibold">{typedTitle}</span>
              <span className="inline-block w-[2px] h-5 md:h-6 bg-electric-light ml-1 align-middle animate-pulse" />
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="text-body-muted text-base md:text-lg max-w-lg leading-relaxed"
          >
            {profile?.bio}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <MagneticButton
              as="a"
              href="#projects"
              variant="solid"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              View Projects
            </MagneticButton>
            <MagneticButton as="a" href={profile?.resumeUrl ?? '/resume.pdf'} variant="outline" download>
              Download Resume
            </MagneticButton>
          </motion.div>

          {/* Quick stat pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-wrap gap-3 mt-2"
          >
            {[
              { num: '6+', label: 'Years Exp' },
              { num: '42+', label: 'Projects' },
              { num: '18', label: 'Clients' },
            ].map(({ num, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card"
              >
                <span className="font-display text-lg font-bold gradient-text-2">{num}</span>
                <span className="text-xs text-body-muted font-display tracking-wide">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="font-display text-[9px] tracking-[0.4em] uppercase text-body-muted">Scroll</span>
        <div className="w-5 h-9 rounded-full border border-electric-light/40 flex items-start justify-center p-1.5 mt-1">
          <motion.div
            className="w-1 h-1.5 rounded-full bg-electric-light"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
