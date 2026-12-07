import { Award } from 'lucide-react'
import { certifications } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading kicker="Certifications" title="Always learning." intro="Courses and assessments in Java, SQL, cloud and software engineering, plus 5+ other technical certifications." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.05} className="h-full">
            <div className="glass group flex h-full items-start gap-4 rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-sky/40">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/5 text-sky transition-transform duration-500 group-hover:rotate-12">
                <Award size={22} />
              </span>
              <div>
                <p className="font-display text-lg font-medium leading-snug">{c.name}</p>
                <p className="mt-1 text-sm text-dim">{c.issuer}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
