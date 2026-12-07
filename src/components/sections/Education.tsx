import { GraduationCap } from 'lucide-react'
import { education, profile } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { Tilt } from '../ui/Tilt'

export function Education() {
  const [degree, ...school] = education
  return (
    <Section id="education">
      <SectionHeading kicker="Education" title="Where it started." />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Reveal className="h-full">
          <Tilt className="h-full rounded-3xl" max={5}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2a1710] via-[#14161a] to-[#0d1b24] p-8 md:p-10">
              <GraduationCap size={34} className="text-ember" />
              <p className="mt-8 text-sm text-soft">{degree.period}</p>
              <h3 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{degree.title}</h3>
              <p className="mt-3 text-lg text-soft">{degree.school}</p>
              <div className="mt-10 flex items-end justify-between gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="text-sm text-dim">CGPA</p>
                  <p className="font-display text-4xl font-semibold">{profile.cgpa}<span className="text-xl text-dim"> / 10</span></p>
                </div>
                <p className="text-right text-sm text-dim">Graduating<br /><span className="text-base text-white">{profile.graduation}</span></p>
              </div>
            </div>
          </Tilt>
        </Reveal>
        <div className="grid gap-4">
          {school.map((s, i) => (
            <Reveal key={s.title} delay={0.1 + i * 0.08} className="h-full">
              <div className="glass flex h-full flex-wrap items-center justify-between gap-4 rounded-3xl p-7">
                <div>
                  <p className="text-sm text-dim">{s.period}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1 text-soft">{s.school}</p>
                </div>
                <p className="font-display text-3xl font-semibold">{s.score}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
