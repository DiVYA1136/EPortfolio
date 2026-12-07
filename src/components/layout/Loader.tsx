import { motion } from 'motion/react'
import { useEffect } from 'react'
import { profile } from '../../data/portfolio'

type LoaderProps = { onDone: () => void; duration?: number }

/** Full-screen intro: the name rises in, a progress line fills, then the curtain lifts. */
export function Loader({ onDone, duration = 1500 }: LoaderProps) {
  useEffect(() => {
    const t = window.setTimeout(onDone, duration)
    return () => window.clearTimeout(t)
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="overflow-hidden px-6 text-center">
        <motion.p
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-semibold tracking-[-0.03em] md:text-6xl"
        >
          {profile.name}
          <span className="text-ember">.</span>
        </motion.p>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-ember to-sky"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: duration / 1000 - 0.1, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
