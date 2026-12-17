import Reveal from './Reveal.jsx'

/** Eyebrow + title + intro, shown inside a frosted panel. */
export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className="mb-12 max-w-2xl" scale={0.97}>
      <div className="panel relative overflow-hidden p-6 sm:p-8">
        <p className="eyebrow relative">{eyebrow}</p>
        <h2 className="relative mt-3 text-3xl sm:text-4xl">{title}</h2>
        {children && <p className="relative mt-4 text-base leading-relaxed text-muted">{children}</p>}
      </div>
    </Reveal>
  )
}
