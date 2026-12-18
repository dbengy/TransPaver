import { useEffect, useState } from 'react'

/**
 * Tiny hash router (no extra library needed). It works on GitHub Pages
 * because everything after the # never reaches the server.
 *
 *   #/project/<id>   → full project page
 *   #/gallery        → photo gallery
 *   #about, #skills… → sections of the home page
 *
 * Any other hash (such as the "skip to content" link, #main) leaves the
 * current page as it is.
 */
const HOME_IDS = ['home', 'about', 'skills', 'projects', 'contact']

function parse(prev) {
  let hash = window.location.hash
  try {
    hash = decodeURIComponent(hash)
  } catch {
    /* keep the raw hash */
  }
  const project = hash.match(/^#\/project\/([^/?#]+)/)
  if (project) return { name: 'project', id: project[1] }
  if (/^#\/gallery/.test(hash)) return { name: 'gallery' }
  if (hash === '' || hash === '#' || HOME_IDS.includes(hash.slice(1))) return { name: 'home' }
  return prev ?? { name: 'home' }
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse())

  useEffect(() => {
    const onChange = () =>
      setRoute((prev) => {
        const next = parse(prev)
        return next.name === prev.name && next.id === prev.id ? prev : next
      })
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

/** Link target for a project page. */
export const projectHref = (id) => `#/project/${encodeURIComponent(id)}`
