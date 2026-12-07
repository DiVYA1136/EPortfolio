import { Download, FileText } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { buttonPrimary } from '../ui/buttons'
import { Magnetic } from '../ui/Magnetic'
import { Reveal } from '../ui/Reveal'

export function ResumeDownload() {
  return (
    <section id="resume" className="px-5 sm:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-r from-ember/20 via-white/[0.03] to-sky/20 p-8 md:p-12">
          <div aria-hidden className="blob-b absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember/30 blur-[90px]" />
          <div className="relative flex flex-wrap items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <span className="glass grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-ember"><FileText size={26} /></span>
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Want it all on one page?</h2>
                <p className="mt-2 max-w-lg text-soft">Download my resume as a PDF: experience, projects, skills and education.</p>
              </div>
            </div>
            <Magnetic>
              <a href={profile.resume} download className={buttonPrimary}>Download resume <Download size={16} /></a>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
