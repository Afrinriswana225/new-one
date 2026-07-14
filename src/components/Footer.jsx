import { profile } from '../data/content'
import SocialIcons from './SocialIcons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative px-6 md:px-10 py-12">
      {/* Gradient top border */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.4) 30%, rgba(37,99,235,0.6) 50%, rgba(56,189,248,0.4) 70%, transparent 100%)' }}
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-display text-lg text-electric-light tracking-wider">&lt;YN /&gt;</span>
          <span className="font-display text-xs text-body-muted">
            © {year} {profile.name}. Crafted with React, Tailwind & Three.js.
          </span>
        </div>

        <div className="flex items-center gap-8">
          <span className="hidden md:block font-display text-xs text-body-muted tracking-widest uppercase opacity-60">
            Built with ♥ and coffee
          </span>
          <SocialIcons />
        </div>
      </div>
    </footer>
  )
}
