/**
 * GALLERY: every photo you put in  src/assets/gallery/  appears automatically.
 *
 * Tip: name the file  YYYY-MM-what-it-shows.jpg
 *   2026-03-asphalt-sample-preparation.jpg  →  "Asphalt sample preparation"  ·  Mar 2026
 * The date in the name is used to sort (newest first) and is shown under the photo.
 * Several photos, ONE caption: add  --1, --2, --3  before the extension.
 *   2026-10-moscow-competition--1.jpg, 2026-10-moscow-competition--2.jpg
 *   → one tile "Moscow competition" with a "2 photos" badge; the viewer steps through them.
 * Use words separated by - or _ for the caption. Resize photos to about 1600 px
 * wide (under 500 KB) so the page stays fast.
 */
const files = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function getGallery() {
  const groups = new Map()
  Object.entries(files).forEach(([path, url]) => {
    const file = path.split('/').pop()
    let base = file.replace(/\.[^.]+$/, '')
    const seq = base.match(/--(\d+)$/)
    const order = seq ? Number(seq[1]) : 0
    base = base.replace(/--\d+$/, '')
    const m = base.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?[-_ ]+(.*)$/)
    let date = ''
    let name = base
    if (m) {
      const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3] || 1))
      date = d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
      name = m[4]
    }
    const caption =
      name.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/^./, (c) => c.toUpperCase()) || 'Photo'
    if (!groups.has(base)) groups.set(base, { id: base, key: base, caption, date, photos: [] })
    groups.get(base).photos.push({ id: file, url, caption, date, order, file })
  })
  return [...groups.values()]
    .map((g) => ({ ...g, photos: g.photos.sort((a, b) => a.order - b.order || a.file.localeCompare(b.file)) }))
    .sort((a, b) => b.key.localeCompare(a.key))
}
