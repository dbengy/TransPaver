import { profile } from '../data/profile.js'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Me' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#/gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

/** Navy footer with an orange top rule. `dark` re-themes just this block. */
export default function Footer() {
  return (
    <footer className="dark border-t-4 border-accent bg-bg py-12">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xl font-bold text-navy">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            {profile.role} · {profile.institution}
          </p>
          <p className="mt-6 text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-ink transition hover:text-accent-strong">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 text-ink">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="transition hover:text-accent-strong"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="transition hover:text-accent-strong"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
