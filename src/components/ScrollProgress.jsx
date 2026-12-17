import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin yellow bar at the very top that fills as you scroll down the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[45] h-1 origin-left bg-accent"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}
