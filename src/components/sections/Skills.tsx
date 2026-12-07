import { motion } from 'motion/react'
import { Brain, Code2, Database, LayoutTemplate, Server, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillGroups } from '../../data/portfolio'
import type { SkillIcon } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { Tilt } from '../ui/Tilt'

const icons: Record<SkillIcon, LucideIcon> = { code: Code2, server: Server, layout: LayoutTemplate, database: Database, wrench: Wrench, brain: Brain }

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        kicker="Technical skills"
        title="The stack I work with."
        intro="Grouped by where they sit in an application. Java and Spring Boot are the core; the rest is what it takes to ship a complete feature."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.group} delay={i * 0.06} className="h-full">
              <Tilt className="h-full rounded-3xl" max={6}>
                <div className="glass group h-full rounded-3xl p-7 transition-colors duration-500 hover:border-ember/40">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 text-ember transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon size={22} />
                    </span>
                    <span className="text-sm text-dim">{group.items.length} skills</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{group.group}</h3>
                  <motion.ul
                    className="mt-5 flex flex-wrap gap-2"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.06, delayChildren: 0.2 + i * 0.06 }}
                  >
                    {group.items.map((item) => (
                      <motion.li
                        key={item}
                        variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                        className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-soft transition-colors hover:border-white/30 hover:text-white"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </Tilt>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
