import { motion } from 'framer-motion'
import { BarChart3, Code2, FlaskConical, Ruler, Users } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { LEVELS, skillCategories } from '../data/skills.js'

// Maps the icon name used in src/data/skills.js to the actual icon
const ICONS = { Ruler, FlaskConical, BarChart3, Code2, Users }

/** Four small segments: filled up to `level`. Text label keeps it accessible. */
function LevelMeter({ level }) {
  return (
    <span className="flex items-center gap-2" title={LEVELS[level]}>
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <motion.span
            key={n}
            className={`h-1.5 w-5 rounded-full ${n <= level ? 'bg-accent' : 'bg-line'}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: n * 0.06 }}
            style={{ originX: 0 }}
          />
        ))}
      </span>
      <span className="sr-only">{LEVELS[level]}</span>
    </span>
  )
}

export default function Skills() {
  return (
    // `dark` on the section re-themes it to black, giving the page some rhythm
    <section id="skills" className="dark section-pad relative overflow-hidden bg-bg" aria-labelledby="skills-title">
      <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-page">
        <SectionHeading eyebrow="Skills" title={<span id="skills-title">Technical and professional competencies</span>}>
          Grouped by area. The indicator shows working familiarity, from familiar to advanced, rather than a score.
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, i) => {
            const Icon = ICONS[category.icon] ?? Ruler
            return (
              <Reveal key={category.id} x={i % 2 ? 48 : -48} y={0} delay={(i % 2) * 0.08}>
                <article className="card h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift sm:p-7">
                  <header className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/12 text-accent-strong">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </header>

                  <ul className="divide-y divide-line">
                    {category.skills.map((skill) => (
                      <li key={skill.name} className="flex items-center justify-between gap-4 py-3">
                        <span className="text-sm text-ink">{skill.name}</span>
                        <LevelMeter level={skill.level} />
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted">
            {Object.entries(LEVELS).map(([n, label]) => (
              <span key={n} className="flex items-center gap-1.5">
                <span className="flex gap-0.5" aria-hidden="true">
                  {[1, 2, 3, 4].map((s) => (
                    <span key={s} className={`h-1 w-2.5 rounded-full ${s <= Number(n) ? 'bg-accent' : 'bg-line'}`} />
                  ))}
                </span>
                {label}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
