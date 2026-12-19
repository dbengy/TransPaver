import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react'
import ProjectVisual from './ProjectVisual.jsx'
import { GithubIcon } from './BrandIcons.jsx'
import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'
import { projectHref } from '../hooks/useRoute.js'
import { formatDate, publicUrl } from '../lib/format.js'

/**
 * Writing the full description (in src/data/projects.js → body):
 *   body: [
 *     'A normal paragraph.',
 *     '## A heading',
 *     '- a bullet point',
 *     '- another bullet point',
 *   ]
 * If `body` is not given, `details` is shown instead.
 */
// Inline formatting inside a paragraph or bullet:
//   [word to click](https://example.com)  → link      **bold words** → bold
function Inline({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) {
      const external = /^https?:/i.test(link[2])
      return (
        <a
          key={i}
          href={link[2]}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="font-semibold text-accent-strong underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
        >
          {link[1]}
        </a>
      )
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={i} className="font-bold text-navy">{bold[1]}</strong>
    return part
  })
}

function Body({ items }) {
  const blocks = []
  items.forEach((text) => {
    if (text.startsWith('## ')) blocks.push({ type: 'h', text: text.slice(3) })
    else if (text.startsWith('- ')) {
      const last = blocks[blocks.length - 1]
      if (last?.type === 'ul') last.items.push(text.slice(2))
      else blocks.push({ type: 'ul', items: [text.slice(2)] })
    } else blocks.push({ type: 'p', text })
  })
  return (
    <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-ink/90">
      {blocks.map((b, i) =>
        b.type === 'h' ? (
          <h2 key={i} className="pt-4 text-2xl font-bold text-navy">
            {b.text}
          </h2>
        ) : b.type === 'ul' ? (
          <ul key={i} className="space-y-2">
            {b.items.map((li) => (
              <li key={li} className="flex gap-3">
                <span className="mt-2.5 h-2 w-2 shrink-0 bg-accent" aria-hidden="true" />
                <span><Inline text={li} /></span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}><Inline text={b.text} /></p>
        ),
      )}
    </div>
  )
}

export default function ProjectPage({ id }) {
  const project = projects.find((p) => p.id === id)
  const others = projects.filter((p) => p.id !== id)

  useEffect(() => {
    const previous = document.title
    document.title = project ? `${project.title} | ${profile.name}` : `Project not found | ${profile.name}`
    return () => {
      document.title = previous
    }
  }, [project])

  if (!project) {
    return (
      <section className="container-page py-40 text-center">
        <h1 className="text-3xl font-extrabold text-navy">Project not found</h1>
        <p className="mt-3 text-muted">That project does not exist, or its link has changed.</p>
        <a href="#projects" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </a>
      </section>
    )
  }

  const body = project.body ?? (project.details ? [project.details] : [])
  const extra = (project.images ?? []).map((i) => (typeof i === 'string' ? { src: i } : i))

  return (
    <motion.article
      className="container-page pb-24 pt-28 sm:pt-32"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        href="#projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-accent-strong transition-all hover:gap-3"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All projects
      </a>

      <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
        {/* Main column */}
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-5xl">{project.title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            {project.date && (
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                {formatDate(project.date)}
              </span>
            )}
            {project.status && (
              <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-slate">
                {project.status}
              </span>
            )}
            {project.placeholder && (
              <span className="rounded-full border border-dashed border-accent-strong/60 px-3 py-1 text-xs font-semibold text-accent-strong">
                Sample entry
              </span>
            )}
          </div>

          {/* Main picture, shown whole (not cropped) */}
          <figure className="mt-8">
            {project.image ? (
              <img
                src={publicUrl(project.image)}
                alt={`${project.title}: project image`}
                className="w-full rounded-md border border-line"
              />
            ) : (
              <div className="aspect-[16/8] overflow-hidden rounded-md border border-line">
                <ProjectVisual project={project} />
              </div>
            )}
            {project.imageCaption && (
              <figcaption className="mt-2 text-sm italic text-muted">{project.imageCaption}</figcaption>
            )}
          </figure>

          <p className="mt-8 border-l-4 border-accent pl-5 text-xl font-medium leading-relaxed text-navy">
            {project.summary}
          </p>

          <Body items={body} />

          {/* Quick facts */}
          <dl className="mt-10 grid gap-6 rounded-md border border-line bg-soft p-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent-strong">My contribution</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink/90">{project.contribution}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent-strong">Tools and topics</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span key={tool} className="rounded bg-navy/[0.07] px-2.5 py-1 text-xs font-semibold text-slate">
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              <GithubIcon className="h-4 w-4" />
              View repository
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}

          {/* More pictures: project.images = ['/images/projects/a.jpg', { src: '/images/b.jpg', caption: '…' }] */}
          {extra.length > 0 && (
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {extra.map((img) => (
                <figure key={img.src}>
                  <img
                    src={publicUrl(img.src)}
                    alt={img.caption ?? `${project.title}: additional image`}
                    loading="lazy"
                    className="w-full rounded-md border border-line"
                  />
                  {img.caption && <figcaption className="mt-2 text-sm italic text-muted">{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        {others.length > 0 && (
          <aside aria-label="Other projects" className="lg:sticky lg:top-24">
            <h2 className="border-b-2 border-accent pb-2 text-sm font-bold uppercase tracking-[0.16em] text-accent-strong">
              Other projects
            </h2>
            <ul className="mt-5 space-y-6">
              {others.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <a
                    href={projectHref(p.id)}
                    className="group block overflow-hidden rounded-md border border-line bg-surface shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <div className="aspect-[16/8] overflow-hidden">
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
                        <ProjectVisual project={p} />
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-[15px] font-bold leading-snug text-navy group-hover:underline">{p.title}</p>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.summary}</p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong">
                        Read more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </motion.article>
  )
}
