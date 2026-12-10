import Reveal from '../common/Reveal'
import { services } from '../../data/content'
import { Blocks, Monitor, PanelsTopLeft, ShoppingBag, Wrench } from 'lucide-react'

const serviceIcons = [Monitor, PanelsTopLeft, ShoppingBag, Blocks, Wrench]

export default function Services() {
  return (
    <section id="servicios" className="px-6 py-24 md:px-12 md:py-32">
      <div className="section-shell">
        <Reveal>
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-cyan">Lo que hacemos</p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-.055em] md:text-6xl">Ideas claras.<br className="hidden sm:block" /> Soluciones bien hechas.</h2>
            <p className="max-w-sm leading-relaxed text-white/60">De una primera página a una plataforma digital completa, construimos lo que tu siguiente etapa necesita.</p>
          </div>
        </Reveal>
        <div className="mt-12 grid auto-rows-[minmax(15rem,auto)] gap-3 md:mt-16 md:grid-cols-12 md:gap-4">
          {services.map((service, i) => (
            <Reveal key={service.t} delay={i * 0.06} className={service.s}>
              <article className="group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden border border-white/10 bg-navy/55 p-6 transition-colors duration-500 hover:border-cyan/50 hover:bg-navy md:p-7">
                <div className="flex items-start justify-between"><span className="text-sm font-semibold tracking-widest text-cyan/80">0{i + 1}</span>{(() => { const Icon = serviceIcons[i]; return <Icon aria-hidden="true" className="service__icon h-8 w-8 text-cyan/75" strokeWidth={1.35} /> })()}</div>
                <div>
                  <h3 className="max-w-sm text-2xl font-semibold leading-tight tracking-[-.04em] md:text-3xl">{service.t}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">{service.d}</p>
                  <p className="mt-4 text-sm font-semibold text-cyan">{service.b}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
