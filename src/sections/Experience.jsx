import { FiDownload } from 'react-icons/fi'
import Section, { Reveal } from '../components/Section'
import { certifications, experience, profile } from '../data'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I’ve been building">
      <ol className="relative space-y-14 border-l border-white/10 pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={job.company + job.period} className="relative">
            <span
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-zinc-950 sm:-left-[45px]"
              aria-hidden="true"
            />
            <Reveal>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold text-white">
                  {job.role} <span className="text-accent">· {job.company}</span>
                </h3>
                <p className="shrink-0 font-mono text-sm text-zinc-500">{job.period}</p>
              </div>
              {job.note && <p className="mt-1 text-sm italic text-zinc-500">{job.note}</p>}

              <div className="mt-6 space-y-6">
                {job.projects.map((p, i) => (
                  <div
                    key={p.title || i}
                    className={p.title ? 'rounded-2xl border border-white/10 bg-white/[0.02] p-6' : ''}
                  >
                    {p.title && <h4 className="font-semibold text-zinc-100">{p.title}</h4>}
                    <ul className={`space-y-2.5 leading-relaxed ${p.title ? 'mt-3' : ''}`}>
                      {p.points.map((pt) => (
                        <li key={pt.slice(0, 32)} className="flex gap-3">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    {p.stack && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {p.stack.map((t) => (
                          <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-zinc-300">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-14 flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Certifications</p>
          <ul className="mt-2 space-y-1 text-sm text-zinc-300">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        {profile.resume && (
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            <FiDownload /> Download resume
          </a>
        )}
      </Reveal>
    </Section>
  )
}
