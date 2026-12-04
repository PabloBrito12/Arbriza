import Reveal from '../common/Reveal'
import { services } from '../../data/content'

export default function Services() {
  return (
    <section id="servicios" className="px-6 py-28 md:px-12">
      <Reveal>
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-violet">Servicios</p>
        <h2 className="max-w-3xl font-serif text-4xl md:text-6xl">Lo que hacemos por tu negocio.</h2>
      </Reveal>
      <div className="mt-16 grid auto-rows-[minmax(14rem,auto)] gap-4 md:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.06} className={s.s}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-navy/60 p-7 transition-colors duration-500 hover:border-violet/60 hover:bg-indigo/30">
              <span className="font-serif text-5xl text-paper/15 transition-colors group-hover:text-violet">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-2xl md:text-3xl">{s.t}</h3>
                <p className="mt-3 text-paper/65">{s.d}</p>
                <p className="mt-4 translate-y-2 text-sm text-violet opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-md:translate-y-0 max-md:opacity-100">{s.b}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
