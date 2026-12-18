import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/**
 * Full-screen photo viewer.
 * Esc closes · ← → change photo · focus stays inside · page behind does not scroll.
 */
export default function Lightbox({ photos, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const photo = photos[index]
  const hasMany = photos.length > 1

  const go = (step) => onChange((index + step + photos.length) % photos.length)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : ''
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      previouslyFocused?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key === 'ArrowLeft' && hasMany) return go(-1)
      if (e.key === 'ArrowRight' && hasMany) return go(1)
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll('button:not([disabled])')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, hasMany, onClose])

  const btn =
    'absolute z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${photos.length}: ${photo.caption}`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050d18]/95 p-4 sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo viewer" className={`${btn} right-4 top-4`}>
        <X className="h-5 w-5" />
      </button>
      {hasMany && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${btn} left-3 top-1/2 -translate-y-1/2 sm:left-6`}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${btn} right-3 top-1/2 -translate-y-1/2 sm:right-6`}>
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <img
        key={photo.id}
        src={photo.url}
        alt={photo.caption}
        className="max-h-[78vh] max-w-full rounded-md object-contain shadow-2xl"
      />
      <p className="mt-5 max-w-2xl text-center text-base font-semibold text-white">{photo.caption}</p>
      <p className="mt-1 text-sm text-white/60">
        {photo.date && `${photo.date} · `}
        {index + 1} / {photos.length}
      </p>
    </motion.div>
  )
}
