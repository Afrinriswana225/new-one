import TiltCard from './TiltCard'

// Placeholder "screenshot" — a subtle navy/blue gradient mesh standing in
// for a real project image, swap the <div> below for an <img> when ready.
function PlaceholderShot() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950">
      <div className="absolute inset-0 opacity-40 bg-accent-gradient-radial" />
    </div>
  )
}

export default function ProjectCard({ project, onOpen, size = 'default' }) {
  return (
    <TiltCard
      onClick={() => onOpen(project)}
      className={`group relative rounded-2xl overflow-hidden glass-card cursor-pointer ${
        size === 'large' ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[4/3]'
      }`}
    >
      <div data-cursor-hover className="absolute inset-0">
        <PlaceholderShot />

        {/* Navy-to-transparent gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />

        <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
          <h3 className="font-display text-xl md:text-2xl text-white mb-2">{project.name}</h3>
          <p className="text-body-muted text-sm mb-4 line-clamp-2">{project.description}</p>

          {/* Hover-reveal tech tags + links */}
          <div className="flex flex-wrap gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out">
            {project.tags.map((tag) => (
              <span key={tag} className="pill px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4 mt-4 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out delay-75">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-display text-white border border-electric-light/50 rounded-full px-4 py-1.5 hover:bg-electric-light/15 transition-colors"
            >
              Live ↗
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-display text-white border border-white/30 rounded-full px-4 py-1.5 hover:bg-white/10 transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </TiltCard>
  )
}
