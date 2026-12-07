import { AnimatePresence, motion } from 'motion/react'
import { Calendar, Check, ChevronDown, ExternalLink } from 'lucide-react'
import { useId, useState } from 'react'
import type { Project } from '../../data/portfolio'
import { projectMockups } from '../mockups'
import { GitHubIcon } from '../ui/BrandIcons'
import { buttonGhost, buttonPrimary } from '../ui/buttons'
import { Magnetic } from '../ui/Magnetic'
import { Reveal } from '../ui/Reveal'

type ProjectCardProps = { project: Project; index: number }

const VISIBLE_FEATURES = 3

function Feature({ text }: { text: string }) {
  return (
    <li className="flex gap-3 text-[15px] text-white/85">
      <Check size={18} className="mt-0.5 shrink-0 text-leaf" />
      {text}
    </li>
  )
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const Mockup = projectMockups[project.id]
  const shown = project.features.slice(0, VISIBLE_FEATURES)
  const hidden = project.features.slice(VISIBLE_FEATURES)

  return (
    <Reveal>
      <article className="glass group grid overflow-hidden rounded-[32px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className={`relative overflow-hidden bg-panel ${index % 2 ? 'lg:order-2' : ''}`}>
          <div className="aspect-[16/10] h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
            <Mockup />
          </div>
          <span className="glass absolute left-5 top-5 rounded-full px-3 py-1 font-mono text-xs text-soft">0{index + 1}</span>
        </div>

        <div className="flex flex-col p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="text-ember">{project.tagline}</span>
            {project.period && <span className="flex items-center gap-1.5 text-dim"><Calendar size={14} />{project.period}</span>}
          </div>
          <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{project.name}</h3>
          <p className="mt-4 leading-relaxed text-soft">{project.description}</p>

          <ul className="mt-6 space-y-2.5">
            {shown.map((f) => <Feature key={f} text={f} />)}
          </ul>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.ul
                id={listId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2.5 overflow-hidden pt-2.5"
              >
                {hidden.map((f) => <Feature key={f} text={f} />)}
              </motion.ul>
            )}
          </AnimatePresence>
          {hidden.length > 0 && (
            <button
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls={listId}
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium text-soft transition-colors hover:text-white"
            >
              {expanded ? 'Show less' : `Show all ${project.features.length} features`}
              <ChevronDown size={16} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
            </button>
          )}

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.map((t) => (
              <li key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-soft">{t}</li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
            {project.github && (
              <Magnetic>
                <a href={project.github} target="_blank" rel="noreferrer" className={buttonPrimary}><GitHubIcon /> GitHub</a>
              </Magnetic>
            )}
            {project.demo && (
              <Magnetic>
                <a href={project.demo} target="_blank" rel="noreferrer" className={buttonGhost}>Live demo <ExternalLink size={16} /></a>
              </Magnetic>
            )}
            {project.note && <p className="text-sm text-dim">{project.note}</p>}
          </div>
        </div>
      </article>
    </Reveal>
  )
}
