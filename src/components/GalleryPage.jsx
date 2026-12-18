import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, Images, ZoomIn } from 'lucide-react'
import Lightbox from './Lightbox.jsx'
import { getGallery } from '../lib/gallery.js'
import { profile } from '../data/profile.js'

export default function GalleryPage() {
  const groups = useMemo(() => getGallery(), [])
  const [open, setOpen] = useState(null) // { g: group index, i: photo index } or null

  useEffect(() => {
    const previous = document.title
    document.title = `Gallery | ${profile.name}`
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <>
      {/* Navy page header */}
      <section className="dark relative overflow-hidden bg-bg pb-14 pt-32 sm:pt-40" aria-labelledby="gallery-title">
        <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-page">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="eyebrow">Gallery</p>
            <h1 id="gallery-title" className="mt-3 text-4xl font-extrabold uppercase tracking-wide text-navy sm:text-5xl">
              Life in the lab and field
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Moments from my research and engineering work. Select a photo to view it larger.
            </p>
          </motion.div>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-1.5 bg-[repeating-linear-gradient(90deg,#E87722_0_56px,transparent_56px_96px)]"
          aria-hidden="true"
        />
      </section>

      <section className="bg-soft py-14 sm:py-20" aria-label="Photo gallery">
        <div className="container-page">
          {groups.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-md border border-dashed border-line bg-surface p-10 text-center">
              <Camera className="mx-auto h-10 w-10 text-accent-strong" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-navy">Photos coming soon</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                New photos from my work will appear here.
              </p>
            </div>
          ) : (
            <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
              {groups.map((group, i) => {
                const photo = group.photos[0]
                const count = group.photos.length
                return (
                <motion.li
                  key={group.id}
                  className="mb-5 break-inside-avoid"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen({ g: i, i: 0 })}
                    aria-label={count > 1 ? `View ${count} photos: ${group.caption}` : `View photo: ${group.caption}`}
                    className="group relative block w-full overflow-hidden rounded-md border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <img
                      src={photo.url}
                      alt={group.caption}
                      loading="lazy"
                      decoding="async"
                      className="block w-full transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    {count > 1 && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#091A30]/85 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                        <Images className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {count} photos
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#091A30]/90 to-transparent p-4 pt-12 text-left opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span>
                        <span className="block text-sm font-bold text-white">{group.caption}</span>
                        {group.date && <span className="block text-xs text-white/70">{group.date}</span>}
                      </span>
                      <ZoomIn className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    </span>
                  </button>
                </motion.li>
                )
              })}
            </ul>
          )}
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            photos={groups[open.g].photos}
            index={open.i}
            onClose={() => setOpen(null)}
            onChange={(i) => setOpen({ g: open.g, i })}
          />
        )}
      </AnimatePresence>
    </>
  )
}
