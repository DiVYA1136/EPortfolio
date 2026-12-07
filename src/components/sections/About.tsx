import { profile } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const facts = [
  { label: 'Studying', value: `B.Tech CSE, ${profile.university}` },
  { label: 'Graduating', value: profile.graduation },
  { label: 'CGPA', value: `${profile.cgpa} / 10` },
  { label: 'Based in', value: profile.location },
]

export function About() {
  return (
    <Section id="about">
      <SectionHeading kicker="About me" title={<>Backend at heart,<br />full stack in practice.</>} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Reveal className="space-y-6 text-lg leading-relaxed text-soft">
          <p>
            I'm a <span className="text-white">Computer Science Engineering student</span> at {profile.university} who enjoys the part of software most people never see: the services, APIs and data models that make an application work. <span className="text-white">Java and Spring Boot</span> are where I'm most at home.
          </p>
          <p>
            I like solving problems properly, and a strong base in <span className="text-white">data structures, algorithms and OOP</span> helps me reason about what I build rather than guess.
          </p>
          <p>
            Through a <span className="text-white">software development apprenticeship and internships</span>, I've worked on backend features for a student transportation platform, an AI-powered support chatbot, and AI image-processing pipelines. What I want next is more of the same: <span className="text-white">real-world applications</span> that people use.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <dl className="glass grid grid-cols-2 gap-px overflow-hidden rounded-3xl">
            {facts.map((f) => (
              <div key={f.label} className="bg-ink/40 p-6">
                <dt className="text-sm text-dim">{f.label}</dt>
                <dd className="mt-2 font-display text-lg font-medium leading-snug text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
