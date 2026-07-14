import { AnimatePresence, motion } from 'framer-motion'

// Full case-study modal: problem -> solution -> tech -> result, on a
// frosted navy-glass panel.
export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl glass-panel p-8 md:p-12"
          >
            <button
              onClick={onClose}
              data-cursor-hover
              aria-label="Close"
              className="absolute top-6 right-6 w-9 h-9 rounded-full glass-card flex items-center justify-center text-white"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <span className="font-display text-xs tracking-[0.3em] uppercase text-electric-light">
              Case Study
            </span>
            <h3 className="font-display text-3xl md:text-4xl text-white mt-3 mb-8">{project.name}</h3>

            <div className="flex flex-col gap-8">
              <div>
                <h4 className="font-display text-sm uppercase tracking-wide text-electric-light mb-2">
                  Problem
                </h4>
                <p className="text-body-muted leading-relaxed">{project.caseStudy.problem}</p>
              </div>
              <div>
                <h4 className="font-display text-sm uppercase tracking-wide text-electric-light mb-2">
                  Solution
                </h4>
                <p className="text-body-muted leading-relaxed">{project.caseStudy.solution}</p>
              </div>
              <div>
                <h4 className="font-display text-sm uppercase tracking-wide text-electric-light mb-2">
                  Tech
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.caseStudy.tech.map((tech) => (
                    <span key={tech} className="pill px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-display text-sm uppercase tracking-wide text-electric-light mb-2">
                  Result
                </h4>
                <p className="text-body-muted leading-relaxed">{project.caseStudy.result}</p>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="btn-solid px-6 py-3 rounded-full text-sm"
              >
                View Live ↗
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="btn-outline px-6 py-3 rounded-full text-sm"
              >
                View Code ↗
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
