import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi'
import Section, { Reveal } from '../components/Section'
import { profile, projects } from '../data'

function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-white/20 hover:bg-white/[0.04]"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">{project.category}</span>
        {project.featured && (
          <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
            Featured
          </span>
        )}
      </div>

      <h3 className="mt-4 text-xl font-semibold text-white">
        <a href={project.live || project.repo} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
          {project.title}
          <FiArrowUpRight className="ml-1 inline -translate-y-px opacity-0 transition-opacity group-hover:opacity-100" />
        </a>
      </h3>
      <p className="mt-3 flex-1 leading-relaxed">{project.description}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <li key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-zinc-300">
            {t}
          </li>
        ))}
      </ul>

      <div className="relative z-10 mt-6 flex gap-5 border-t border-white/5 pt-5 text-sm">
        <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
          <FiGithub /> Source
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
            <FiExternalLink /> Live demo
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Personal projects"
      intro="Things I’ve built on my own time — from an offline RAG assistant to ML experiments and web apps. Each links to its source code."
    >
      <Reveal>
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                filter === c ? 'bg-white text-zinc-950' : 'border border-white/10 text-zinc-300 hover:border-white/25'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="mt-10 text-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white"
        >
          More on GitHub <FiArrowUpRight />
        </a>
      </Reveal>
    </Section>
  )
}
