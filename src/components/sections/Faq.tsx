import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import Reveal from '../common/Reveal'
import { faq } from '../../data/content'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()
  return (
    <section id="faq" className="px-6 py-24 md:px-12 md:py-32">
      <div className="section-shell grid gap-10 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-cyan">Preguntas frecuentes</p>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-.055em] md:text-6xl">Lo que quizá te preguntas.</h2>
        </Reveal>
        <Reveal className="md:col-span-7 md:col-start-6">
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faq.map((item, i) => (
              <div key={item.q}>
                <button id={`faq-question-${i}`} onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={open === i ? `faq-answer-${i}` : undefined} className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium transition-colors hover:text-cyan md:text-lg">
                  {item.q}
                  <Plus className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45 text-cyan' : 'text-white/60'}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-question-${i}`} initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduceMotion ? undefined : { height: 0, opacity: 0 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.3 }} className="overflow-hidden">
                      <p className="max-w-2xl pb-5 leading-relaxed text-white/60">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
