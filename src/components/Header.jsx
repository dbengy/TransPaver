import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown, Download } from 'lucide-react'
import TypeWriter from './TypeWriter.jsx'
import { profile } from '../data/profile.js'

// Settings can be overridden in src/data/profile.js (headerWords, headerIntro, heroImage).
// These defaults are used when they are not set there.
const words = profile.headerWords ?? [
  'Pavement Engineering',
  'Geometric Road Design',
  'Machine Learning for Pavement Analysis',
]
const intro =
  profile.headerIntro ??
  'I specialise in pavement engineering, geometric design for roads and machine learning for pavement analysis.'
const heroImage = profile.heroImage ?? `${import.meta.env.BASE_URL}images/hero-road.svg`

/**
 * Full-screen banner at the very top of the page.
 *  - Background picture (src/data/profile.js → heroImage) drifts slowly as you scroll
 *  - Headline types out the words in `headerWords`
 *  - Always dark, so the white navbar text stays readable in light and dark mode
 */
export default function Header() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.9 } } }
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#091A30] text-white"
      aria-labelledby="header-title"
    >
      {/* Background picture (slightly oversized so the drift never shows an edge) */}
      <motion.div
        className="absolute -inset-x-2 -top-8 bottom-[-12%] -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})`, y: still ? 0 : bgY }}
        aria-hidden="true"
      />
      {/* Darkening layers keep the text readable on any picture */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0C2340]/70 via-[#0C2340]/30 to-[#091A30]/90" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_55%,rgb(9_26_48/0.4),transparent_75%)]"
        aria-hidden="true"
      />

      <motion.div style={{ opacity: still ? 1 : fade }} className="container-page w-full py-28 text-center">
        <motion.div variants={container} initial="hidden" animate="show" className="mx-auto max-w-4xl">
          <motion.p
            variants={item}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {profile.name} · {profile.role}
          </motion.p>

          <motion.h1
            id="header-title"
            variants={item}
            className="mt-7 font-display text-4xl font-semibold leading-[1.1] text-white [text-shadow:0_2px_30px_rgb(0_0_0/0.55)] sm:text-6xl lg:text-7xl"
          >
            My research focuses on:
            <span className="mt-2 block min-h-[3.4em] text-accent sm:min-h-[2.3em] [&_.typewriter-cursor]:bg-accent">
              <TypeWriter words={words} wait={1800} />
            </span>
          </motion.h1>

          <motion.p variants={item} className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="btn bg-accent text-[#0C2340] shadow-lift hover:-translate-y-0.5 hover:brightness-105"
            >
              View my projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.cv}
              download
              className="btn border border-white/40 bg-white/5 text-white backdrop-blur hover:-translate-y-0.5 hover:bg-white/15"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down to About Me"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-white/80 hover:text-accent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: still ? 0 : [0, 7, 0] }}
        transition={{ opacity: { delay: 1.8 }, y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1.8 } }}
      >
        <ChevronDown className="h-7 w-7" />
      </motion.a>

      {/* Road-marking stripe along the bottom edge */}
      <div
        className="absolute inset-x-0 bottom-0 h-1.5 bg-[repeating-linear-gradient(90deg,#E87722_0_56px,transparent_56px_96px)]"
        aria-hidden="true"
      />
    </section>
  )
}
