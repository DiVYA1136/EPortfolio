import { motion, useScroll } from 'motion/react'
import { Briefcase } from 'lucide-react'
import { useRef } from 'react'
import type { Role } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'

/** Vertical timeline whose line fills as you scroll through it. Used for work and internships. */
export function Timeline({ roles }: { roles: Role[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })

  return (
    <ol ref={ref} className="relative ml-3 border-l border-line md:ml-[220px]">
      <motion.span aria-hidden className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-ember to-sky" style={{ scaleY: scrollYProgress }} />
      {roles.map((r, i) => (
        <li key={r.company} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
          <span
            className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-ink ${r.current ? 'bg-ember shadow-[0_0_0_6px_rgb(255_138_92/0.2)]' : 'bg-white/40'}`}
          />
          <Reveal delay={i * 0.05}>
            {(r.dates || r.place) && (
              <div className="md:absolute md:-left-[268px] md:top-1 md:w-[190px] md:text-right">
                {r.dates && <p className="whitespace-nowrap text-sm font-medium text-white">{r.dates}</p>}
                {r.place && <p className="text-sm text-dim">{r.place}</p>}
              </div>
            )}
            <div className={`mt-2 md:mt-0 ${r.points.length ? 'glass rounded-3xl p-6 md:p-8' : 'py-1'}`}>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{r.role}</h3>
                {r.current && <span className="rounded-full bg-ember/15 px-2.5 py-0.5 text-xs font-medium text-ember">Current</span>}
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-soft">
                <Briefcase size={15} /> {r.company}
                {r.alias && <span className="text-dim">({r.alias})</span>}
              </p>
              {r.points.length > 0 && (
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-white/80">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ember" />{p}</li>
                  ))}
                </ul>
              )}
              {r.tech.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {r.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-soft">{t}</li>)}
                </ul>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
