/**
 * GALLERY: every photo you put in  src/assets/gallery/  appears automatically.
 *
 * Tip: name the file  YYYY-MM-what-it-shows.jpg
 *   2026-03-asphalt-sample-preparation.jpg  →  "Asphalt sample preparation"  ·  Mar 2026
 * The date in the name is used to sort (newest first) and is shown under the photo.
 * Use words separated by - or _ for the caption. Resize photos to about 1600 px
 * wide (under 500 KB) so the page stays fast.
 */
const files = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function getGallery() {
  return Object.entries(files)
    .map(([path, url]) => {
      const file = path.split('/').pop()
      const base = file.replace(/\.[^.]+$/, '')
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
      return { id: file, file, url, caption, date }
    })
    .sort((a, b) => b.file.localeCompare(a.file))
}
