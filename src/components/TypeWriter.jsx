import { useEffect, useState } from 'react'

/**
 * React version of the original TypeWriter class.
 * Types a word, pauses, deletes it, then moves to the next word.
 *
 * Props
 *   words      array of strings to cycle through
 *   wait       pause (ms) once a word is fully typed       (default 2000)
 *   typeSpeed  ms per typed character                      (default 90)
 *   deleteSpeed ms per deleted character                   (default 45)
 *
 * Accessibility: screen readers get the full list of words once (not every
 * keystroke), and visitors who prefer reduced motion see a still word.
 */
export default function TypeWriter({ words, wait = 2000, typeSpeed = 90, deleteSpeed = 45 }) {
  const [txt, setTxt] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (reduced || !words.length) return undefined

    const fullTxt = words[wordIndex % words.length]
    let delay = isDeleting ? deleteSpeed : typeSpeed
    let next

    if (!isDeleting && txt === fullTxt) {
      // Word finished: pause, then start deleting
      delay = wait
      next = () => setIsDeleting(true)
    } else if (isDeleting && txt === '') {
      // Word removed: short pause, then move on to the next word
      delay = 500
      next = () => {
        setIsDeleting(false)
        setWordIndex((i) => i + 1)
      }
    } else {
      next = () =>
        setTxt(isDeleting ? fullTxt.substring(0, txt.length - 1) : fullTxt.substring(0, txt.length + 1))
    }

    const id = setTimeout(next, delay)
    return () => clearTimeout(id)
  }, [txt, isDeleting, wordIndex, words, wait, typeSpeed, deleteSpeed, reduced])

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {reduced ? words[0] : txt}
        {!reduced && <span className="typewriter-cursor" />}
      </span>
    </>
  )
}
