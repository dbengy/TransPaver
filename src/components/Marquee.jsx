import { profile } from '../data/profile.js'

/**
 * Slowly scrolling band of keywords between the hero and the skills section.
 * Words come from `interests` in src/data/profile.js. Decorative only
 * (the same words are already in the page), so it is hidden from screen readers.
 */
export default function Marquee() {
  const items = [...profile.interests, ...profile.interests]
  return (
    <div
      className="relative z-10 overflow-hidden border-y-2 border-[#111113] bg-accent py-3 text-[#111113]"
      aria-hidden="true"
    >
      {/* Content is repeated twice so the -50% slide loops seamlessly */}
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="px-6 text-sm font-semibold uppercase tracking-[0.2em]">{word}</span>
                <span className="h-2 w-2 rounded-full bg-[#111113]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
