import { ArrowUpRight } from 'lucide-react'
import { profile, projects } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        kicker="Selected work"
        title="Projects that solve real problems."
        intro="From computer vision in a parking lot to the paperwork at a hostel gate. Open a card to see every feature."
      />
      <div className="space-y-8">
        {projects.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
      </div>
      <Reveal className="mt-10 text-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-soft transition-colors hover:text-white">
          More on GitHub <ArrowUpRight size={16} />
        </a>
      </Reveal>
    </Section>
  )
}
