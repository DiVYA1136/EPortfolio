import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { hasFinePointer } from '../../hooks/useFinePointer'

/** A soft glow and a small ring that follow the mouse. Desktop only; off for reduced motion. */
export function Cursor() {
  const reduce = useReducedMotion()
  const [finePointer] = useState(hasFinePointer)
  const enabled = finePointer && !reduce
  const [overTarget, setOverTarget] = useState(false)
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const ringX = useSpring(x, { stiffness: 500, damping: 40 })
  const ringY = useSpring(y, { stiffness: 500, damping: 40 })
  const glowX = useSpring(x, { stiffness: 60, damping: 20 })
  const glowY = useSpring(y, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const target = e.target as HTMLElement | null
      setOverTarget(!!target?.closest('a,button,input,textarea,[data-hover]'))
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ x: glowX, y: glowY, background: 'radial-gradient(circle, rgb(255 138 92 / 0.10), transparent 60%)' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 mix-blend-difference"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: overTarget ? 44 : 18,
          height: overTarget ? 44 : 18,
          backgroundColor: overTarget ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      />
    </>
  )
}
