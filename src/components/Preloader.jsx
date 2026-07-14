import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Full-screen preloader: animated blue progress ring + percentage counter
// on a navy backdrop, before the page content is revealed.
export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + Math.random() * 12 + 4, 100)
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 600)
        }
        return next
      })
    }, 140)
    return () => clearInterval(interval)
  }, [])

  const circumference = 2 * Math.PI * 54

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #050B18 0%, #0A1428 50%, #050B18 100%)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
        >
          {/* Ambient glow orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)', filter: 'blur(60px)' }}
            />
            <div
              className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full opacity-5"
              style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)', filter: 'blur(40px)' }}
            />
          </div>

          <div className="relative flex flex-col items-center gap-8">
            {/* Logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl tracking-widest"
              style={{ color: '#38BDF8', letterSpacing: '0.25em' }}
            >
              &lt;YN /&gt;
            </motion.div>

            {/* Progress ring — fixed: percentage centered inside the SVG wrapper */}
            <div className="relative" style={{ width: 160, height: 160 }}>
              <svg
                width="160"
                height="160"
                viewBox="0 0 120 120"
                className="-rotate-90"
                style={{ display: 'block' }}
              >
                {/* Track */}
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(56,189,248,0.10)" strokeWidth="2" />
                {/* Animated fill */}
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#preloader-gradient)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - (progress / 100) * circumference}
                  style={{ transition: 'stroke-dashoffset 0.15s ease' }}
                />
                <defs>
                  <linearGradient id="preloader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
              </svg>
              {/* Percentage — absolutely centered over the SVG */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  className="font-display font-bold text-white"
                  style={{ fontSize: '1.6rem', lineHeight: 1 }}
                >
                  {Math.floor(progress)}
                </span>
                <span className="font-display text-xs text-electric-light mt-0.5" style={{ letterSpacing: '0.1em' }}>
                  %
                </span>
              </div>
            </div>

            {/* Name / brand label */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col items-center gap-2"
            >
              <span
                className="font-display text-sm uppercase"
                style={{ letterSpacing: '0.45em', color: '#38BDF8' }}
              >
                Loading Portfolio
              </span>
              {/* Animated dots */}
              <div className="flex gap-1.5 mt-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1 h-1 rounded-full"
                    style={{ background: 'rgba(56,189,248,0.6)' }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
