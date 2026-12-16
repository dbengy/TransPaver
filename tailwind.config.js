/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      /*
       * Colours are CSS variables (defined in src/index.css) so the whole
       * site can switch between light and dark mode without per-element
       * `dark:` classes.  Edit the palette in ONE place: src/index.css.
       */
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        navy: 'rgb(var(--c-navy) / <alpha-value>)',
        slate: 'rgb(var(--c-slate) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        'accent-strong': 'rgb(var(--c-accent-strong) / <alpha-value>)',
        'on-navy': 'rgb(var(--c-on-navy) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(16 36 58 / 0.04), 0 8px 24px -12px rgb(16 36 58 / 0.12)',
        lift: '0 2px 4px rgb(16 36 58 / 0.05), 0 24px 40px -20px rgb(16 36 58 / 0.28)',
      },
    },
  },
  plugins: [],
}
