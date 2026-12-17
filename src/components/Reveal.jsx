import { motion } from 'framer-motion'

/**
 * Fades and slides its children into place once, when they scroll into view.
 *   y      start offset below (px)       x      start offset sideways (px)
 *   scale  start scale (1 = no zoom)     delay  seconds to wait
 * Reduced-motion visitors get the content instantly (handled globally by
 * <MotionConfig reducedMotion="user"> in App.jsx).
 */
export default function Reveal({ children, delay = 0, y = 24, x = 0, scale = 1, className = '', as = 'div' }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
