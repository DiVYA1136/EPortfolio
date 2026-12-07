import type { ReactNode } from 'react'

type SectionProps = { id: string; children: ReactNode; className?: string }

/** Standard page section: anchor id, side gutters and the 1152px content width. */
export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`px-5 py-24 sm:px-8 md:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}
