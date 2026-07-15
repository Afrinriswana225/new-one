import { useState } from 'react'
import { usePortfolioDataContext } from '../context/PortfolioDataContext'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'

export default function Projects() {
  const { projects } = usePortfolioDataContext()
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" className="relative py-32 md:py-40 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg opacity-50 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading eyebrow="Selected Work" title="Projects that shipped." className="mb-16" />

        {/* Asymmetric bento grid — first project spans wider than the rest */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1} className={i === 0 ? 'md:col-span-2' : ''}>
              <ProjectCard project={project} onOpen={setActiveProject} size={i === 0 ? 'large' : 'default'} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
