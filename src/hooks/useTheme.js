import { useCallback, useEffect, useState } from 'react'

/**
 * Light / dark theme.
 * - Starts from the saved choice, otherwise the visitor's system preference.
 * - The <html> class is also set by a tiny script in index.html so the page
 *   never flashes the wrong theme while loading.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    // Keep the mobile browser UI colour in step with the theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#091624' : '#10243A')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage can be blocked (private mode), the toggle still works */
    }
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return { theme, toggle }
}
