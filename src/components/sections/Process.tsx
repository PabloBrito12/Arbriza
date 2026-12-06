import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import Reveal from '../common/Reveal'
import { process } from '../../data/content'

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  return (
    <section id="proceso" className="px-6 py-24 md:px-12 md:py-32">
      <div className="section-shell grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-cyan">Cómo trabajamos</p>
          <h2 className="text-4xl font-semibold leading-tight tracking-[-.055em] md:text-6xl">Un buen proceso hace la diferencia.</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-white/60">Sabes qué sigue, quién participa y cuándo puedes revisar cada avance.</p>
        </Reveal>
        <div ref={ref} className="relative md:col-span-7 md:col-start-6">
          <span aria-hidden className="absolute bottom-0 left-0 top-1 w-px bg-white/10" />
          {!reduceMotion && <motion.span aria-hidden style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-0 top-1 w-px origin-top bg-cyan" />}
          <ol className="space-y-10 pl-10 md:space-y-12">
            {process.map((step, i) => (
              <li key={step.t}>
                <Reveal delay={i * 0.04}>
                <span className="text-xs font-bold uppercase tracking-[.18em] text-cyan">Etapa 0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-.035em] md:text-3xl">{step.t}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-white/60">{step.r}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
