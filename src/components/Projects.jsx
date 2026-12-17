import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'
import { CATEGORIES, projects } from '../data/projects.js'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  // Only offer filters that actually contain a project
  const available = useMemo(
    () => CATEGORIES.filter((c) => c === 'All' || projects.some((p) => p.category === c)),
    [],
  )
  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )
  const close = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" className="section-pad relative overflow-hidden" aria-labelledby="projects-title">
      {/* Wavy edge: continues the black Skills band above into this section */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-16 w-full text-[#091A30]"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0H1440V28C1180 72 1000 8 720 34 460 58 220 62 0 24Z" fill="currentColor" />
      </svg>
      <div className="container-page">
        <SectionHeading eyebrow="Projects" title={<span id="projects-title">Research and engineering work</span>}>
          A selection of research areas and projects. Filter by topic, or open a card for details.
        </SectionHeading>

        {/* Category filter */}
        <Reveal>
          <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
            {available.map((category) => {
              const isActive = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-line bg-surface text-slate hover:border-accent hover:text-accent-strong'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          {filter !== 'All' ? ` in ${filter}` : ''}
        </p>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
