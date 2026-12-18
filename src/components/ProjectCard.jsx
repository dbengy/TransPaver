import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual.jsx'
import { projectHref } from '../hooks/useRoute.js'
import { formatDate } from '../lib/format.js'

/** News-style card: picture, category, bold title, short summary, date. The whole card is one link. */
export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex"
    >
      <a
        href={projectHref(project.id)}
        className="flex w-full flex-col overflow-hidden rounded-md border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
            <ProjectVisual project={project} />
          </div>
          {project.placeholder && (
            <span className="absolute left-3 top-3 rounded-full border border-dashed border-accent-strong/60 bg-bg/90 px-2.5 py-1 text-[11px] font-semibold text-accent-strong backdrop-blur">
              Sample entry
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent-strong">{project.category}</p>
          <h3 className="mt-2 text-2xl font-bold leading-snug text-navy decoration-accent decoration-2 underline-offset-4 group-hover:underline">
            {project.title}
          </h3>
          <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-ink/80">{project.summary}</p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
            <span className="inline-flex items-center gap-1.5 font-semibold text-accent-strong transition-all group-hover:gap-2.5">
              Read more
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-muted">{formatDate(project.date) || project.status}</span>
          </div>
        </div>
      </a>
    </motion.article>
  )
}
