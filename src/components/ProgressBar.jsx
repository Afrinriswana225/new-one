import { motion } from 'framer-motion'

// White track, electric-blue gradient fill, animates in from 0 -> level
// once scrolled into view.
export default function ProgressBar({ name, level, delay = 0 }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-display text-[color:var(--text-primary)]">{name}</span>
        <span className="text-xs text-body-muted">{level}%</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-accent-gradient"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}
