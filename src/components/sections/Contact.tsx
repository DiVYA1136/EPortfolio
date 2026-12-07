import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { useState } from 'react'
import type { ChangeEvent, ComponentType, FormEvent } from 'react'
import { profile } from '../../data/portfolio'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { buttonPrimary } from '../ui/buttons'
import { Magnetic } from '../ui/Magnetic'
import { Reveal } from '../ui/Reveal'

type FormState = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof FormState, string>>

const emptyForm: FormState = { name: '', email: '', subject: '', message: '' }

const contactLinks: { icon: ComponentType<{ size?: number }>; label: string; value: string; href: string; external: boolean }[] = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: LinkedInIcon, label: 'LinkedIn', value: 'in/divyasreegedela99', href: profile.linkedin, external: true },
  { icon: GitHubIcon, label: 'GitHub', value: 'github.com/DiVYA1136', href: profile.github, external: true },
]

function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = 'Please add your name.'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Please add a valid email address.'
  if (!form.message.trim()) errors.message = 'Please write a message.'
  return errors
}

/**
 * The form has no server behind it: on submit it opens the visitor's email app with the
 * message filled in, and offers a copy button in case no email app is set up.
 */
export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [composed, setComposed] = useState(false)
  const [copied, setCopied] = useState<'' | 'email' | 'message'>('')

  const update = (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value })

  const body = `${form.message}\n\n${form.name}\n${form.email}`
  const subject = form.subject.trim() || `Hello from ${form.name}`

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setComposed(true)
  }

  const copy = async (text: string, key: 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      window.setTimeout(() => setCopied(''), 1800)
    } catch {
      setCopied('')
    }
  }

  const field =
    'w-full rounded-2xl border border-line bg-white/[0.03] px-4 py-3.5 text-base text-white placeholder:text-dim outline-none transition-colors focus:border-ember/60 focus:bg-white/[0.05]'

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-4xl font-display text-[clamp(40px,6.5vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Let's build something <span className="text-gradient">great together.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-soft">
            I'm looking for Java developer, backend developer and full stack developer roles. Write to me directly or use the form.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <Reveal className="space-y-3">
            {contactLinks.map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="glass group flex min-h-[76px] items-center gap-4 rounded-2xl px-5 transition-colors hover:border-white/25"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-ember"><Icon size={19} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-dim">{label}</span>
                  <span className="block break-all text-white">{value}</span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            ))}
            <button onClick={() => copy(profile.email, 'email')} className="inline-flex min-h-11 items-center gap-2 px-1 text-sm text-soft hover:text-white">
              {copied === 'email' ? <Check size={16} className="text-leaf" /> : <Copy size={16} />}
              {copied === 'email' ? 'Email copied' : 'Copy email address'}
            </button>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block" htmlFor="contact-name">
                  <span className="mb-2 block text-sm text-soft">Name</span>
                  <input id="contact-name" value={form.name} onChange={update('name')} className={field} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />
                  {errors.name && <span className="mt-1.5 block text-sm text-rose">{errors.name}</span>}
                </label>
                <label className="block" htmlFor="contact-email">
                  <span className="mb-2 block text-sm text-soft">Email</span>
                  <input id="contact-email" type="email" value={form.email} onChange={update('email')} className={field} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} />
                  {errors.email && <span className="mt-1.5 block text-sm text-rose">{errors.email}</span>}
                </label>
              </div>
              <label className="mt-4 block" htmlFor="contact-subject">
                <span className="mb-2 block text-sm text-soft">Subject</span>
                <input id="contact-subject" value={form.subject} onChange={update('subject')} className={field} placeholder="Role, project or question" />
              </label>
              <label className="mt-4 block" htmlFor="contact-message">
                <span className="mb-2 block text-sm text-soft">Message</span>
                <textarea id="contact-message" value={form.message} onChange={update('message')} rows={5} className={`${field} resize-y`} placeholder="Tell me a little about it" aria-invalid={!!errors.message} />
                {errors.message && <span className="mt-1.5 block text-sm text-rose">{errors.message}</span>}
              </label>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Magnetic><button type="submit" className={buttonPrimary}>Send message <Send size={16} /></button></Magnetic>
                <p className="text-sm text-dim">Opens your email app with the message ready.</p>
              </div>
              <AnimatePresence>
                {composed && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 rounded-2xl border border-line bg-white/[0.03] p-4 text-sm text-soft" role="status">
                    Your email app should have opened with this message. If it didn't, copy it and send it to <span className="text-white">{profile.email}</span>.{' '}
                    <button type="button" onClick={() => copy(`Subject: ${subject}\n\n${body}`, 'message')} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-white">
                      {copied === 'message' ? <><Check size={15} className="text-leaf" /> Copied</> : <><Copy size={15} /> Copy message</>}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
