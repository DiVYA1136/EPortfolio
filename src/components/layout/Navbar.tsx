import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, profile } from '../../data/portfolio'
import { buttonPrimary } from '../ui/buttons'

/** Floating glass navigation with an animated active-section pill and a full-screen mobile menu. */
export function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['top', ...navLinks.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled ? 'glass shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)]' : 'border border-transparent'
        }`}
      >
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Divya<span className="text-ember">.</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${active === n.id ? 'text-white' : 'text-soft hover:text-white'}`}
              >
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download
            className="hidden min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-ink transition-colors hover:bg-ember sm:inline-flex"
          >
            Resume <Download size={15} />
          </a>
          <button onClick={() => setOpen(true)} className="glass grid h-11 w-11 place-items-center rounded-full lg:hidden" aria-label="Open menu" aria-expanded={open}>
            <Menu size={20} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] overflow-y-auto bg-ink/95 px-6 pb-10 pt-6 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex justify-end">
              <button onClick={() => setOpen(false)} className="glass grid h-11 w-11 place-items-center rounded-full" aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <ul className="mt-6 space-y-1">
              {navLinks.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-2 font-display text-4xl font-semibold tracking-tight">
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={profile.resume} download className={`${buttonPrimary} mt-10`}>
              Download resume <Download size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
