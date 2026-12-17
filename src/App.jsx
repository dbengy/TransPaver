import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar, { NAV_ITEMS } from './components/Navbar.jsx'
import Header from './components/Header.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import Loader from './components/Loader.jsx'
import Marquee from './components/Marquee.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import { useTheme } from './hooks/useTheme.js'
import { useActiveSection } from './hooks/useActiveSection.js'

const SECTION_IDS = NAV_ITEMS.map((n) => n.id)

export default function App() {
  const { theme, toggle } = useTheme()
  const active = useActiveSection(SECTION_IDS)
  const [loading, setLoading] = useState(true)

  // Short splash; instantly skipped for visitors who prefer reduced motion
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setLoading(false), reduce ? 0 : 900)
    return () => clearTimeout(t)
  }, [])

  return (
    // reducedMotion="user" makes every Framer Motion animation respect the OS setting
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />

      <main id="main">
        <Header />
        <About />
        <Marquee />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
