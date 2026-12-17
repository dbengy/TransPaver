import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, GraduationCap, MapPin } from 'lucide-react'
import TypeWriter from './TypeWriter.jsx'
import { profile } from '../data/profile.js'

/**
 * Profile photo with a graceful fallback: if public/images/profile.jpg does
 * not exist yet, a monogram placeholder is shown instead of a broken image.
 */
function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto w-64 sm:w-72 lg:w-80">
      {/* offset frame */}
      <div
        className="absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] border border-accent/60"
        aria-hidden="true"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface shadow-lift">
        {failed ? (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-3 bg-navy/[0.06] text-slate"
            role="img"
            aria-label="Profile photo placeholder"
          >
            <span className="font-display text-6xl font-semibold text-navy">{profile.initials}</span>
            <span className="text-xs uppercase tracking-[0.18em]">Photo placeholder</span>
          </div>
        ) : (
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width="640"
            height="800"
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
            fetchPriority="high"
          />
        )}
      </div>
    </div>
  )
}

export default function Hero() {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  }
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="about" className="relative overflow-hidden pt-28 sm:pt-32" aria-labelledby="hero-title">
      <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-14 pb-20 sm:pb-28 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow flex items-center gap-2">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            {profile.role}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl font-display text-xl leading-snug text-slate sm:text-2xl"
          >
            {profile.headline}
          </motion.p>

          {/* Typewriter line: cycles through the interests listed in src/data/profile.js */}
          <motion.p variants={item} className="mt-5 flex min-h-[1.75rem] flex-wrap items-center gap-x-2 text-lg">
            <span className="text-muted">Focused on</span>
            <span className="font-medium text-accent-strong">
              <TypeWriter words={profile.interests} />
            </span>
          </motion.p>

          <motion.div variants={item} className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
            {profile.bio.map((paragraph) => (
              <p key={paragraph} className="max-w-xl">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.ul variants={item} className="mt-6 flex max-w-xl flex-wrap gap-2" aria-label="Research interests">
            {profile.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-slate"
              >
                {interest}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={profile.cv} download className="btn-primary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <a href="#projects" className="btn-secondary">
              View my projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.p variants={item} className="mt-8 flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent-strong" aria-hidden="true" />
            {profile.institution} · {profile.location}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  )
}
