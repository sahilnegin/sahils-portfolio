import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data'

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] },
})

function CodeCard() {
  const k = 'text-fuchsia-300' // keyword
  const s = 'text-emerald-300' // string
  const f = 'text-sky-300' // function / decorator
  const c = 'text-zinc-500' // muted
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 shadow-2xl shadow-black/50 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-zinc-700" />
        <span className="h-3 w-3 rounded-full bg-zinc-700" />
        <span className="h-3 w-3 rounded-full bg-zinc-700" />
        <span className="ml-3 font-mono text-xs text-zinc-500">main.py</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-zinc-300">
        <code>
          <span className={k}>from</span> fastapi <span className={k}>import</span> FastAPI{'\n\n'}
          app = <span className={f}>FastAPI</span>(){'\n\n'}
          <span className={f}>@app.get</span>(<span className={s}>"/developer"</span>){'\n'}
          <span className={k}>def</span> <span className={f}>sahil</span>():{'\n'}
          {'    '}<span className={k}>return</span> {'{'}{'\n'}
          {'        '}<span className={s}>"role"</span>: <span className={s}>"Backend & AI Engineer"</span>,{'\n'}
          {'        '}<span className={s}>"at"</span>: <span className={s}>"AlphaDroid"</span>,{'\n'}
          {'        '}<span className={s}>"stack"</span>: [<span className={s}>"FastAPI"</span>, <span className={s}>"LangGraph"</span>, <span className={s}>"RAG"</span>],{'\n'}
          {'        '}<span className={s}>"open_to"</span>: [<span className={s}>"Full-time"</span>, <span className={s}>"Freelance"</span>],{'\n'}
          {'    }'}{'\n\n'}
          <span className={c}># GET /developer → 200 OK</span>
        </code>
      </pre>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          {profile.available && (
            <motion.div
              {...fade(0)}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availabilityText}
            </motion.div>
          )}

          <motion.p {...fade(0.05)} className="mt-6 font-mono text-sm text-accent">
            Hi, I’m {profile.name} — {profile.role}
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {profile.headline}
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-lg leading-relaxed">
            {profile.summary}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-accent-strong"
            >
              View my work
              <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
            {profile.resume && (
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <FiDownload /> Resume
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:text-white"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.div {...fade(0.4)} className="mt-10 flex items-center gap-5 text-zinc-500">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-white">
              <FiGithub size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-white">
              <FiLinkedin size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:text-white">
              <FiMail size={20} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="hidden sm:block"
        >
          <CodeCard />
        </motion.div>
      </div>
    </section>
  )
}
