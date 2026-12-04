import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import Reveal from '../common/Reveal'
import { process } from '../../data/content'

export default function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  return (
    <section id="proceso" className="px-6 py-28 md:px-12">
      <Reveal>
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-violet">Proceso</p>
        <h2 className="max-w-3xl font-serif text-4xl md:text-6xl">Cómo trabajamos contigo.</h2>
      </Reveal>
      <ol ref={ref} className="relative mt-16 max-w-3xl space-y-14 pl-10">
        <span aria-hidden className="absolute left-0 top-1 h-full w-px bg-white/10" />
        <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute left-0 top-1 h-full w-px origin-top bg-violet" />
        {process.map((s, i) => (
          <Reveal key={s.t}>
            <li>
              <span className="text-sm text-violet">Etapa 0{i + 1}</span>
              <h3 className="mt-1 font-serif text-3xl">{s.t}</h3>
              <p className="mt-2 text-paper/65">{s.r}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
