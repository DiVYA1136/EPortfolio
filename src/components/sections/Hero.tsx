import { motion } from 'motion/react'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import portrait from '../../assets/profile.jpg'
import { profile } from '../../data/portfolio'
import { buttonGhost, buttonPrimary } from '../ui/buttons'
import { Magnetic } from '../ui/Magnetic'
import { Tilt } from '../ui/Tilt'
import { Typing } from '../ui/Typing'

const codeLines: [string, string][] = [
  ['@RestController', 'text-sky'],
  ['public class OutPassController {', 'text-white'],
  ['  @PostMapping("/passes")', 'text-sky'],
  ['  Pass apply(@RequestBody Request r) {', 'text-white'],
  ['    return service.submit(r);', 'text-soft'],
  ['  }', 'text-white'],
  ['}', 'text-white'],
]

const floatingChips = [
  { label: 'Java', position: 'left-[-6%] top-[18%]', delay: 0 },
  { label: 'Spring Boot', position: 'right-[-8%] top-[8%]', delay: 0.6 },
  { label: 'MySQL', position: 'right-[-4%] bottom-[30%]', delay: 1.2 },
  { label: 'React', position: 'left-[-2%] bottom-[38%]', delay: 1.8 },
]

function Portrait() {
  const [loaded, setLoaded] = useState(true)
  if (!loaded) {
    return <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#2a1a14] to-[#0f1a22] font-display text-7xl font-semibold">DG</div>
  }
  return <img src={portrait} alt={`Portrait of ${profile.name}`} onError={() => setLoaded(false)} className="h-full w-full object-cover object-top" />
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px]">
      <div aria-hidden className="spin-slow absolute -inset-8 rounded-full border border-dashed border-white/10" />
      <div aria-hidden className="absolute -inset-2 rounded-[36px] bg-gradient-to-br from-ember/40 via-transparent to-sky/30 blur-2xl" />
      <Tilt className="relative h-full rounded-[32px]" max={6}>
        <div className="relative h-full overflow-hidden rounded-[32px] border border-white/10 bg-panel">
          <Portrait />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />
          <div className="glass absolute bottom-5 left-5 flex items-center gap-2 rounded-full px-3 py-1.5 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            Open to opportunities
          </div>
        </div>
      </Tilt>
      {floatingChips.map((chip) => (
        <motion.span
          key={chip.label}
          className={`glass absolute ${chip.position} hidden rounded-full px-4 py-2 text-sm font-medium sm:block`}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: chip.delay, ease: 'easeInOut' }}
        >
          {chip.label}
        </motion.span>
      ))}
      <motion.div
        aria-hidden
        className="glass absolute -bottom-10 -left-6 hidden w-[300px] rounded-2xl p-4 font-mono text-[11.5px] leading-relaxed shadow-2xl md:block lg:-left-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <div className="mb-3 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-leaf" />
        </div>
        {codeLines.map(([line, color], i) => (
          <div key={i} className={`${color} whitespace-pre`}>{line}</div>
        ))}
      </motion.div>
    </div>
  )
}

export function Hero() {
  const lineVariants = { hidden: { y: '110%' }, show: { y: 0 } }
  return (
    <section id="top" className="relative px-5 pb-24 pt-36 sm:px-8 md:pt-44">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="mb-6 flex items-center gap-2 text-soft">
            <MapPin size={16} className="text-ember" /> {profile.name} · {profile.location}
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.12, delayChildren: 1.5 }}
            className="font-display text-[clamp(44px,7.2vw,92px)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            {['Building scalable', 'solutions', 'through code.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={lineVariants} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className={`block ${i === 2 ? 'text-gradient' : ''}`}>
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8 }}>
            <p className="mt-8 font-display text-2xl font-medium md:text-3xl">
              I'm a <Typing words={profile.roles} />
            </p>
            <p className="mt-3 text-[15px] text-dim">{profile.roles.join(' | ')}</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
              A Computer Science student who builds backend-first web applications with Java, Spring Boot and SQL, and the React front ends that use them.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic><a href="#projects" className={buttonPrimary}>View projects <ArrowRight size={16} /></a></Magnetic>
              <Magnetic><a href={profile.resume} download className={buttonGhost}>Download resume <Download size={16} /></a></Magnetic>
              <Magnetic><a href="#contact" className={buttonGhost}>Contact me <Mail size={16} /></a></Magnetic>
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
