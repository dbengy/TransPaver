import { motion } from 'framer-motion'
import { profile } from '../data/profile.js'

/** Brief branded splash (≈0.9s) that fades away. Skipped for reduced motion. */
export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <motion.span
        className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary font-display text-xl font-semibold text-on-primary"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        {profile.initials}
      </motion.span>
      <span className="mt-6 block h-0.5 w-28 overflow-hidden rounded-full bg-line">
        <motion.span
          className="block h-full bg-accent"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      </span>
    </motion.div>
  )
}
