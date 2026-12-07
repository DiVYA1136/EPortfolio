import { About } from '../components/sections/About'
import { Certifications } from '../components/sections/Certifications'
import { Contact } from '../components/sections/Contact'
import { Education } from '../components/sections/Education'
import { Internships, WorkExperience } from '../components/sections/Experience'
import { Hero } from '../components/sections/Hero'
import { Projects } from '../components/sections/Projects'
import { ResumeDownload } from '../components/sections/ResumeDownload'
import { SkillMarquee } from '../components/sections/SkillMarquee'
import { Skills } from '../components/sections/Skills'

/** The single page of the portfolio, section by section. */
export function Home() {
  return (
    <main className="relative z-10">
      <Hero />
      <SkillMarquee />
      <About />
      <Skills />
      <Projects />
      <WorkExperience />
      <Internships />
      <Certifications />
      <Education />
      <ResumeDownload />
      <Contact />
    </main>
  )
}
