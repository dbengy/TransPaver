import Reveal from './Reveal.jsx'

/** Orange label, bold uppercase title and a short intro. */
export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-wide text-navy sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-muted">{children}</p>}
    </Reveal>
  )
}
