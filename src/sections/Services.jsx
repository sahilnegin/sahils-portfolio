import { FiCpu, FiEye, FiLayout, FiServer } from 'react-icons/fi'
import Section, { Reveal } from '../components/Section'
import { process, services } from '../data'

const icons = { server: FiServer, layout: FiLayout, cpu: FiCpu, eye: FiEye }

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="How I can help"
      intro="Available for freelance work. If you need a solid backend, an AI assistant that talks to your systems, or a pipeline that turns documents into data — let’s talk."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-white/20 hover:bg-white/[0.04]">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={20} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-3 leading-relaxed">{s.description}</p>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">How I work</h3>
        <ol className="mt-6 grid gap-8 md:grid-cols-3">
          {process.map((p) => (
            <li key={p.step} className="border-l border-white/10 pl-5">
              <span className="font-mono text-sm text-accent">{p.step}</span>
              <p className="mt-1 font-semibold text-white">{p.title}</p>
              <p className="mt-2 leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}
