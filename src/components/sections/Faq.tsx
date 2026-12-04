import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import Reveal from '../common/Reveal'
import { faq } from '../../data/content'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="px-6 py-28 md:px-12">
      <Reveal>
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-violet">Preguntas frecuentes</p>
        <h2 className="max-w-3xl font-serif text-4xl md:text-6xl">Antes de escribirnos.</h2>
      </Reveal>
      <div className="mt-14 max-w-3xl divide-y divide-white/10 border-y border-white/10">
        {faq.map((f, i) => (
          <div key={f.q}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg">
              {f.q}
              <Plus className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45 text-violet' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                  <p className="pb-6 text-paper/65">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
