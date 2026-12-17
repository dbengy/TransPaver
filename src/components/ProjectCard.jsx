import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual.jsx'
import { GithubIcon } from './BrandIcons.jsx'

export default function ProjectCard({ project, onOpen, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift"
    >
      {/* Visual */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
          <ProjectVisual project={project} />
        </div>
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-bg/90 px-2.5 py-1 text-[11px] font-medium text-slate backdrop-blur">
            {project.category}
          </span>
          {project.placeholder && (
            <span className="rounded-full border border-dashed border-accent-strong/60 bg-bg/90 px-2.5 py-1 text-[11px] font-medium text-accent-strong backdrop-blur">
              Sample entry
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold leading-snug">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies and tools">
          {project.tools.map((tool) => (
            <li key={tool} className="rounded-md bg-navy/[0.06] px-2 py-1 text-xs font-medium text-slate">
              {tool}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-ink">
          <span className="font-medium text-navy">My contribution: </span>
          <span className="text-muted">{project.contribution}</span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition hover:gap-3 hover:opacity-90"
            aria-label={`View details: ${project.title}`}
          >
            View details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-slate transition hover:border-accent hover:text-accent-strong"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
