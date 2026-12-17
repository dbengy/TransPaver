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
        soft: 'rgb(var(--c-soft) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        navy: 'rgb(var(--c-navy) / <alpha-value>)',
        slate: 'rgb(var(--c-slate) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        'accent-strong': 'rgb(var(--c-accent-strong) / <alpha-value>)',
        'on-navy': 'rgb(var(--c-on-navy) / <alpha-value>)',
        primary: 'rgb(var(--c-primary) / <alpha-value>)',
        'on-primary': 'rgb(var(--c-on-primary) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(12 35 64 / 0.05), 0 8px 24px -12px rgb(12 35 64 / 0.16)',
        lift: '0 2px 4px rgb(12 35 64 / 0.06), 0 24px 40px -20px rgb(12 35 64 / 0.32)',
      },
      /* Gentle, transform-only animations (cheap for the browser) */
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -22px, 0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(16px, -18px, 0) scale(1.06)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        drift: 'drift 11s ease-in-out infinite',
        marquee: 'marquee 34s linear infinite',
      },
    },
  },
  plugins: [],
}
