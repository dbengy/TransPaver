import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import ProjectVisual from './ProjectVisual.jsx'
import { GithubIcon } from './BrandIcons.jsx'

/**
 * Accessible detail window:
 *  - Esc or a click on the backdrop closes it
 *  - focus moves into the dialog, Tab is kept inside it, and focus returns
 *    to the button that opened it
 *  - the page behind does not scroll while it is open
 */
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : ''
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-surface shadow-lift sm:rounded-3xl"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg/90 text-navy backdrop-blur transition hover:border-accent hover:text-accent-strong"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/7] border-b border-line">
          <ProjectVisual project={project} />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-navy/[0.06] px-2.5 py-1 font-medium text-slate">{project.category}</span>
            <span className="rounded-full border border-line px-2.5 py-1 font-medium text-muted">{project.status}</span>
            {project.placeholder && (
              <span className="rounded-full border border-dashed border-accent-strong/60 px-2.5 py-1 font-medium text-accent-strong">
                Sample entry
              </span>
            )}
          </div>

          <h3 id="project-modal-title" className="mt-4 text-2xl font-semibold leading-snug sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.details}</p>

          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="font-medium text-navy">My contribution</dt>
              <dd className="mt-1 text-muted">{project.contribution}</dd>
            </div>
            <div>
              <dt className="font-medium text-navy">Tools and topics</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span key={tool} className="rounded-md bg-navy/[0.06] px-2 py-1 text-xs font-medium text-slate">
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              <GithubIcon className="h-4 w-4" />
              View repository
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
