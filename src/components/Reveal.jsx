import { motion } from 'framer-motion'

// Generic scroll-triggered reveal wrapper — fades + rises into place once
// the element enters the viewport. `delay` lets siblings stagger.
export default function Reveal({ children, delay = 0, y = 32, className = '', once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
