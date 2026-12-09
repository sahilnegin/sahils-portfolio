import Section, { Reveal } from '../components/Section'
import { about } from '../data'

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Backend engineering meets applied AI">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-white/5 rounded-2xl border border-white/10 bg-white/[0.02]">
            {about.facts.map((f) => (
              <div key={f.label} className="px-6 py-5">
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-500">{f.label}</dt>
                <dd className="mt-1.5 text-zinc-200">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
