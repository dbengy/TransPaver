import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, GraduationCap, MapPin, Route } from 'lucide-react'
import { profile } from '../data/profile.js'

/**
 * Profile photo with a graceful fallback: if public/images/profile.jpg does
 * not exist yet, a monogram placeholder is shown instead of a broken image.
 * Two small floating badges add life around it.
 */
function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative mx-auto w-72 sm:w-80 lg:w-[26rem]">
      {/* solid yellow block behind the photo */}
      <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-accent" aria-hidden="true" />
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

      {/* Floating badges (decorative) */}
      <span
        className="card absolute -left-5 top-10 hidden animate-float items-center gap-2 px-3 py-2 text-xs font-medium text-navy sm:flex"
        aria-hidden="true"
      >
        <GraduationCap className="h-4 w-4 text-accent-strong" />
        MPhil · KNUST
      </span>
      <span
        className="card absolute -left-8 bottom-16 hidden animate-drift items-center gap-2 px-3 py-2 text-xs font-medium text-navy sm:flex"
        aria-hidden="true"
      >
        <Route className="h-4 w-4 text-accent-strong" />
        Transport Systems
      </span>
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
    <section id="about" className="relative overflow-hidden pt-16 sm:pt-24" aria-labelledby="hero-title">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page grid items-center gap-14 pb-20 sm:pb-28 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
        {/* Text sits in a frosted panel, not on the bare background */}
        <motion.div variants={container} initial="hidden" animate="show" className="panel p-6 sm:p-10">
          <motion.p variants={item} className="eyebrow flex items-center gap-2">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            {profile.role}
          </motion.p>

          <motion.h2
            id="hero-title"
            variants={item}
            className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h2>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl font-display text-xl leading-snug text-slate sm:text-2xl"
          >
            {profile.headline}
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
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-slate transition hover:-translate-y-0.5 hover:border-accent"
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
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  )
}
