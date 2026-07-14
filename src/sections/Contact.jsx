import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/content'
import { useIsMobile } from '../hooks/useIsMobile'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import FloatingLabelInput from '../components/FloatingLabelInput'
import SocialIcons from '../components/SocialIcons'
import MagneticButton from '../components/MagneticButton'

const ParticleField = lazy(() => import('../three/ParticleField'))

export default function Contact() {
  const isMobile = useIsMobile()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder submit handler — wire up to a real endpoint / service.
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-32 md:py-40 px-6 md:px-10 overflow-hidden">
      {/* Background dots */}
      <div className="absolute inset-0 dot-grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 section-glow pointer-events-none" />
      {!isMobile && (
        <div className="absolute inset-0 opacity-70">
          <Suspense fallback={null}>
            <ParticleField count={500} />
          </Suspense>
        </div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeading eyebrow="Contact" title="Let's build something." align="center" className="mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
          <Reveal delay={0.1} className="md:col-span-2 flex flex-col gap-6">
            <p className="text-body-muted leading-relaxed">
              [Currently open to new opportunities and collaborations. Whether
              it's a full-time role, contract, or an idea worth prototyping —
              I'd love to hear from you.]
            </p>
            <a
              href={`mailto:${profile.email}`}
              data-cursor-hover
              className="font-display text-lg text-electric-light hover:text-white transition-colors"
            >
              {profile.email}
            </a>
            <SocialIcons />
          </Reveal>

          <Reveal delay={0.2} className="md:col-span-3">
            <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-8 flex flex-col gap-6">
              <FloatingLabelInput label="Your Name" name="name" value={form.name} onChange={handleChange} />
              <FloatingLabelInput
                label="Your Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
              />
              <FloatingLabelInput
                label="Your Message"
                name="message"
                as="textarea"
                value={form.message}
                onChange={handleChange}
              />

              <MagneticButton type="submit" variant="solid" className="self-start">
                {submitted ? 'Sent ✓' : 'Send Message'}
              </MagneticButton>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-electric-light"
                >
                  Thanks for reaching out — I'll get back to you shortly.
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
