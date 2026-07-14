import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { socials } from '../data/content'

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
}

// White icon buttons that glow electric blue on hover.
export default function SocialIcons({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socials.map((social) => {
        const Icon = ICONS[social.icon]
        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            aria-label={social.name}
            data-cursor-hover
            className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-white hover:text-electric-light hover:shadow-glow-md transition-all duration-300"
          >
            <Icon size={16} />
          </a>
        )
      })}
    </div>
  )
}
