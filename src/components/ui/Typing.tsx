import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

/** Types and deletes each word in turn. Screen readers get the full list once. */
export function Typing({ words }: { words: string[] }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(reduce ? words[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = words[index % words.length]
    const finishedDeleting = deleting && text === ''
    const delay = finishedDeleting ? 250 : !deleting && text === word ? 1600 : deleting ? 40 : 75
    const t = window.setTimeout(() => {
      if (finishedDeleting) {
        setDeleting(false)
        setIndex((n) => n + 1)
      } else if (!deleting && text === word) setDeleting(true)
      else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)
    return () => window.clearTimeout(t)
  }, [text, deleting, index, words, reduce])

  return (
    <span aria-label={words.join(', ')}>
      <span aria-hidden className="text-gradient">{text}</span>
      <span aria-hidden className="caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.12em] bg-ember" />
    </span>
  )
}
