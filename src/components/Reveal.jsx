import { motion } from 'framer-motion'

/**
 * Fades and slides its children up once, when they scroll into view.
 * Reduced-motion visitors get the content instantly (handled globally by
 * <MotionConfig reducedMotion="user"> in App.jsx).
 */
export default function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
