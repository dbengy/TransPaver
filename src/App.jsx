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
import ProjectPage from './components/ProjectPage.jsx'
import GalleryPage from './components/GalleryPage.jsx'
import { useTheme } from './hooks/useTheme.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { useRoute } from './hooks/useRoute.js'

// Nav items without their own page are sections of the home page
const SECTION_IDS = NAV_ITEMS.filter((n) => !n.href).map((n) => n.id)

export default function App() {
  const { theme, toggle } = useTheme()
  const route = useRoute()
  const isHome = route.name === 'home'
  const activeSection = useActiveSection(SECTION_IDS, isHome)
  const [loading, setLoading] = useState(true)

  // Which nav link to highlight
  const active = isHome ? activeSection : route.name === 'gallery' ? 'gallery' : 'projects'

  // Short splash; instantly skipped for visitors who prefer reduced motion
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setLoading(false), reduce ? 0 : 900)
    return () => clearTimeout(t)
  }, [])

  // When the page changes: inner pages start at the top; going back to the home
  // page jumps to the requested section (e.g. "All projects" → #projects).
  useEffect(() => {
    if (route.name !== 'home') {
      window.scrollTo(0, 0)
      return
    }
    const id = window.location.hash.slice(1)
    const el = id ? document.getElementById(id) : null
    if (el) el.scrollIntoView()
    else if (!id) window.scrollTo(0, 0)
  }, [route.name, route.id])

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
      <Navbar active={active} theme={theme} onToggleTheme={toggle} overHero={isHome} />

      <main id="main">
        {isHome && (
          <>
            <Header />
            <About />
            <Marquee />
            <Skills />
            <Projects />
            <Contact />
          </>
        )}
        {route.name === 'project' && <ProjectPage id={route.id} />}
        {route.name === 'gallery' && <GalleryPage />}
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
