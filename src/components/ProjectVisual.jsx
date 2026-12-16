import { Compass, Layers, Leaf, FlaskConical, ShieldCheck, ChartColumn } from 'lucide-react'

// One icon per project category (names must match CATEGORIES in src/data/projects.js)
const CATEGORY_ICONS = {
  'Pavement & Materials': Layers,
  'Sustainable Infrastructure': Leaf,
  'Environmental Studies': FlaskConical,
  'Transport & Safety': ShieldCheck,
  'Navigation & Sensing': Compass,
  'Data & Visualisation': ChartColumn,
}

/**
 * Project thumbnail. Shows `image` when provided; otherwise a restrained
 * generated placeholder (faint grid + category icon) so the card still looks
 * intentional until you add a real picture.
 */
export default function ProjectVisual({ project, className = '' }) {
  const Icon = CATEGORY_ICONS[project.category] ?? Layers

  if (project.image) {
    const src = `${import.meta.env.BASE_URL}${project.image.replace(/^\//, '')}`
    return (
      <img
        src={src}
        alt={`${project.title}: project image`}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-navy/[0.06] text-slate ${className}`}
      role="img"
      aria-label={`${project.category} illustration`}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.14]" aria-hidden="true">
        <defs>
          <pattern id="vis-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#vis-grid)" />
      </svg>
      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface text-accent-strong shadow-card">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
    </div>
  )
}
