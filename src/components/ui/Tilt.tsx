import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { hasFinePointer } from '../../hooks/useFinePointer'

type TiltProps = { children: ReactNode; className?: string; max?: number }

/** A card that tilts in 3D under the pointer, with a soft light that follows it. */
export function Tilt({ children, className = '', max = 8 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [hover, setHover] = useState(false)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 18 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 18 })
  const light = useTransform(
    [px, py],
    ([x, y]) => `radial-gradient(420px circle at ${Number(x) * 100}% ${Number(y) * 100}%, rgb(255 138 92 / 0.12), transparent 45%)`,
  )

  const onMove = (e: MouseEvent) => {
    if (reduce || !hasFinePointer() || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
    setHover(false)
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={onLeave}
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full rounded-[inherit]"
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{ opacity: hover ? 1 : 0, background: light }}
        />
      </motion.div>
    </div>
  )
}
