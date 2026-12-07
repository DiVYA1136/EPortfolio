import { marqueeSkills } from '../../data/portfolio'

/** An endless strip of technologies between the hero and the rest of the page. */
export function SkillMarquee() {
  const items = [...marqueeSkills, ...marqueeSkills]
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee flex w-max gap-12">
        {items.map((skill, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl font-medium text-white/40 md:text-3xl">
            {skill}
            <span className="h-2 w-2 rounded-full bg-ember/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
