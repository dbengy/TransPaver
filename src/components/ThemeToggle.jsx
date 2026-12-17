import { Moon, Sun } from 'lucide-react'

/** Light/dark switch. The icon shows the mode you will switch TO. */
export default function ThemeToggle({ theme, onToggle, onHero = false }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition hover:border-accent ${
        onHero
          ? 'border-white/30 bg-white/10 text-white hover:text-accent'
          : 'border-line bg-surface text-navy hover:text-accent-strong'
      }`}
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  )
}
