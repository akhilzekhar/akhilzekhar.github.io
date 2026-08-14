import { useState, type ReactNode } from 'react'
import { EMAIL } from '@/content'

/*
  The only things the ten designs share: a working contact form and a way back
  to the gallery. Everything visual is each design's own — a shared shell would
  flatten the very differences these pages exist to show.
*/

export function BackToGallery({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <a
      href="#/"
      className={`fixed bottom-4 left-4 z-[100] border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-opacity hover:opacity-100 ${
        tone === 'dark'
          ? 'border-white/25 bg-black/70 text-white/80'
          : 'border-black/25 bg-white/80 text-black/70'
      } opacity-70`}
    >
      ← All eleven
    </a>
  )
}

type FormProps = {
  className?: string
  fieldClass: string
  labelClass: string
  buttonClass: string
  errorClass: string
  children?: ReactNode
}

export function ContactForm({
  className,
  fieldClass,
  labelClass,
  buttonClass,
  errorClass,
}: FormProps) {
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const email = String(data.get('email') ?? '').trim()
    const brief = String(data.get('brief') ?? '').trim()
    if (!email.includes('@')) return setError('Enter an email address I can reply to.')
    if (!brief) return setError('Tell me the room and the date, even roughly.')
    setError('')
    setSent(true)
  }

  if (sent) {
    return (
      <div className={className}>
        <p className="text-lg">Nothing was sent.</p>
        <p className="mt-2 text-sm opacity-70">
          This form has no back end yet — it is a working front end waiting for a
          mail route. Nothing left your browser.
        </p>
        <button type="button" className={`${buttonClass} mt-6`} onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className={className}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className={labelClass}>Your email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="name@company.com"
          onChange={() => error && setError('')}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="brief" className={labelClass}>The room, the date</label>
        <textarea
          id="brief"
          name="brief"
          rows={4}
          placeholder="6 m x 3 m wall, exhibition hall, load in 12 March, show 14-16 March."
          onChange={() => error && setError('')}
          className={`${fieldClass} resize-y`}
        />
      </div>
      {error && <p role="alert" className={errorClass}>{error}</p>}
      <button type="submit" className={buttonClass}>Send it</button>
      <p className="text-xs opacity-60">
        Placeholder address, replace before this goes live — {EMAIL}
      </p>
    </form>
  )
}
