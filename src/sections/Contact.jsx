import { useState } from 'react'
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import Section, { Reveal } from '../components/Section'
import { profile } from '../data'

const inputClass =
  'w-full rounded-lg border border-white/10 bg-zinc-900/60 px-4 py-3 text-zinc-100 placeholder:text-zinc-500 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // No form service configured: hand off to the visitor's email app.
    if (!profile.formspreeId) {
      const subject = encodeURIComponent(`${data.get('type')} — from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    data.append('_subject', `Portfolio: ${data.get('type')} — ${data.get('name')}`)
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('Request failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build something together">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="text-lg leading-relaxed">
            Have a project in mind, a role to fill, or just want to say hi? Send a message and I’ll get back to you
            within a day or two.
          </p>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Email</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <a href={`mailto:${profile.email}`} className="break-all text-lg font-medium text-white hover:text-accent">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-white/25"
                aria-label="Copy email address"
              >
                {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-zinc-200 hover:border-white/25"
            >
              <FiLinkedin /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-zinc-200 hover:border-white/25"
            >
              <FiGithub /> GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            {/* Spam trap: hidden from people, bots fill it and Formspree drops the submission */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm text-zinc-300">Name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" className={inputClass} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm text-zinc-300">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm text-zinc-300">I’m reaching out about</span>
              <select name="type" className={inputClass} defaultValue="Job opportunity">
                <option>Job opportunity</option>
                <option>Freelance project</option>
                <option>Something else</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm text-zinc-300">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me a bit about the project or role…"
                className={`${inputClass} resize-y`}
              />
            </label>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-accent-strong disabled:opacity-60 sm:w-auto"
            >
              <FiSend /> {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            <p role="status" className="text-sm">
              {status === 'sent' && <span className="text-emerald-400">Thanks! Your message was sent — I’ll reply soon.</span>}
              {status === 'error' && (
                <span className="text-rose-400">
                  Something went wrong. Please email me directly at {profile.email}.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
