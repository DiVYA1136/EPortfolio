import { internships, workExperience } from '../../data/portfolio'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { Timeline } from './Timeline'

export function WorkExperience() {
  return (
    <Section id="experience">
      <SectionHeading kicker="Work experience" title="Where I've put it into practice." intro="Apprenticeship and team roles, most recent first." />
      <Timeline roles={workExperience} />
    </Section>
  )
}

export function Internships() {
  return (
    <Section id="internships" className="pt-0 md:pt-0">
      <SectionHeading kicker="Internships" title="Learning on the job." intro="On-site internships in Hyderabad, most recent first." />
      <Timeline roles={internships} />
    </Section>
  )
}
