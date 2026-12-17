import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import { profile } from '../data/profile.js'

const EMPTY = { name: '', email: '', subject: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Returns an object of { field: 'error message' }. Empty object = valid. */
function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  // status: idle | sending | sent | opened | error
  const [status, setStatus] = useState('idle')

  const hasEndpoint = Boolean(profile.formEndpoint)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      // Move focus to the first invalid field for keyboard / screen reader users
      const first = Object.keys(found)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    if (hasEndpoint) {
      // Real delivery through a form service such as Formspree
      setStatus('sending')
      try {
        const res = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        setValues(EMPTY)
        setStatus('sent')
      } catch {
        setStatus('error')
      }
      return
    }

    // No backend configured: hand the message to the visitor's own email app.
    // Nothing is sent from this page, and the confirmation says so.
    const body = `${values.message.trim()}\n\n, ${values.name.trim()} (${values.email.trim()})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      values.subject.trim(),
    )}&body=${encodeURIComponent(body)}`
    setStatus('opened')
  }

  const inputProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: 'input',
  })

  const links = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: LinkedinIcon, label: 'LinkedIn', value: 'Connect on LinkedIn', href: profile.linkedin, external: true },
    { icon: GithubIcon, label: 'GitHub', value: 'github.com/dbengy', href: profile.github, external: true },
    { icon: MapPin, label: 'Location', value: profile.location },
  ]

  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden bg-gradient-to-b from-bg to-accent/15"
      aria-labelledby="contact-title"
    >
      <div className="container-page">
        <SectionHeading eyebrow="Contact" title={<span id="contact-title">Let’s talk research and collaboration</span>}>
          I welcome messages from researchers, academics, recruiters and industry professionals.
        </SectionHeading>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          {/* Contact details */}
          <Reveal>
            <ul className="space-y-3">
              {links.map(({ icon: Icon, label, value, href, external }) => {
                const content = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent-strong">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-wider text-muted">{label}</span>
                      <span className="block truncate text-sm font-medium text-navy">{value}</span>
                    </span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="card flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lift"
                      >
                        {content}
                        {external && <span className="sr-only">(opens in a new tab)</span>}
                      </a>
                    ) : (
                      <div className="card flex items-center gap-4 p-4">{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="contact-name" label="Name" error={errors.name}>
                  <input type="text" autoComplete="name" placeholder="Your full name" {...inputProps('name')} />
                </Field>
                <Field id="contact-email" label="Email" error={errors.email}>
                  <input type="email" autoComplete="email" placeholder="you@example.com" {...inputProps('email')} />
                </Field>
              </div>
              <Field id="contact-subject" label="Subject" error={errors.subject}>
                <input type="text" placeholder="What is this about?" {...inputProps('subject')} />
              </Field>
              <Field id="contact-message" label="Message" error={errors.message}>
                <textarea rows={6} placeholder="Write your message here" {...inputProps('message')} />
              </Field>

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-70">
                  {status === 'sending' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
                {!hasEndpoint && (
                  <p className="text-xs text-muted">This opens your email app with the message ready to send.</p>
                )}
              </div>

              {/* Feedback (announced to screen readers) */}
              <div role="status" aria-live="polite">
                {status === 'sent' && (
                  <p className="flex items-start gap-2 rounded-xl bg-accent/12 p-4 text-sm text-navy">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
                    Thank you. Your message has been sent and I will reply as soon as I can.
                  </p>
                )}
                {status === 'opened' && (
                  <p className="flex items-start gap-2 rounded-xl bg-accent/12 p-4 text-sm text-navy">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
                    <span>
                      Your email app should now be open with the message ready. Press send there to deliver it. If
                      nothing opened, please email me directly at{' '}
                      <a className="font-medium underline" href={`mailto:${profile.email}`}>
                        {profile.email}
                      </a>
                      .
                    </span>
                  </p>
                )}
                {status === 'error' && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-navy"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                    <span>
                      Sorry, the message could not be sent. Please try again, or email me at{' '}
                      <a className="font-medium underline" href={`mailto:${profile.email}`}>
                        {profile.email}
                      </a>
                      .
                    </span>
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
