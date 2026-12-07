import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = { kicker: string; title: ReactNode; intro?: string }

export function SectionHeading({ kicker, title, intro }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end">
      <div>
        <p className="mb-4 flex items-center gap-3 text-sm text-soft">
          <span className="h-px w-8 bg-ember" />
          {kicker}
        </p>
        <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-balance md:text-6xl">{title}</h2>
      </div>
      {intro && <p className="max-w-xl text-lg leading-relaxed text-soft">{intro}</p>}
    </Reveal>
  )
}
