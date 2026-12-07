import { motion, useReducedMotion, useSpring } from 'motion/react'
import { useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { hasFinePointer } from '../../hooks/useFinePointer'

type MagneticProps = { children: ReactNode; strength?: number }

/** Wraps a button or link so it leans toward the pointer and springs back. */
export function Magnetic({ children, strength = 0.35 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 })

  const onMove = (e: MouseEvent) => {
    if (reduce || !hasFinePointer() || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={{ x, y }} className="inline-block">
      {children}
    </motion.div>
  )
}
