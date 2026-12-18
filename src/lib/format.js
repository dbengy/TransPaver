/** Shows "2026-03-12" as "12 Mar 2026"; any other text (e.g. "March 2026") is shown as typed. */
export function formatDate(value) {
  if (!value) return ''
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const d = new Date(`${value}T12:00:00`)
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    }
  }
  return value
}

/** Turns a path from /public (e.g. "/images/a.png") into a URL that works on GitHub Pages. */
export function publicUrl(path) {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
