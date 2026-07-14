import { useRef } from 'react'
import { motion } from 'framer-motion'

// Button that subtly follows the cursor within its bounds ("magnetic" feel),
// snapping back to rest on mouse leave.
export default function MagneticButton({ as: Tag = 'button', variant = 'solid', className = '', children, ...props }) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`
  }

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)'
  }

  const base =
    'relative inline-flex items-center justify-center px-8 py-4 rounded-full text-sm tracking-wide transition-transform duration-300 ease-premium will-change-transform'
  const variantClass = variant === 'solid' ? 'btn-solid' : 'btn-outline'

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      whileTap={{ scale: 0.96 }}
    >
      <Tag className={`${base} ${variantClass} ${className}`} data-cursor-hover {...props}>
        {children}
      </Tag>
    </motion.div>
  )
}
