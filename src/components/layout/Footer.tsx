import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'

const YEAR = new Date().getFullYear()

export function Footer() {
  const iconLink = 'glass grid h-11 w-11 place-items-center rounded-full text-soft transition-colors hover:text-white'
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-dim">
        <p>
          © {YEAR} {profile.name}. Built with React, TypeScript, Tailwind CSS and Framer Motion.
        </p>
        <div className="flex gap-2">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconLink}><GitHubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconLink}><LinkedInIcon /></a>
          <a href="#top" aria-label="Back to top" className={iconLink}><ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
