import { ArrowUpRight } from 'lucide-react'
import Reveal from '../common/Reveal'
import { projects } from '../../data/content'

export default function Projects() {
  return (
    <section id="proyectos" className="projects px-6 py-28 md:px-12 md:py-36">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="eyebrow mb-5">01 — Trabajo seleccionado</p><h2 className="max-w-3xl font-serif text-5xl leading-[.95] tracking-tight md:text-7xl">Ideas hechas<br />realidad.</h2></div>
          <p className="max-w-sm text-lg text-paper/65">Una pequeña muestra de marcas que ya tienen su propio espacio en internet.</p>
        </div>
      </Reveal>
      <div className="mt-16 grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <a href={p.url} target="_blank" rel="noreferrer" className={`project-card project-card--${i + 1} group block`}>
              <div className="project-card__art">
                <span className="project-card__index">0{i + 1}</span>
                <span className="project-card__orbit" aria-hidden="true" />
                <span className="project-card__wordmark">{i === 0 ? <>Smile<br /><i>Factory</i></> : <>Melissa<br /><i>Velásquez</i></>}</span>
                <span className="project-card__visit"><ArrowUpRight size={23} /></span>
              </div>
              <div className="flex items-start justify-between gap-4 pt-5">
                <div><p className="eyebrow">{p.category}</p><h3 className="mt-2 font-serif text-3xl">{p.name}</h3><p className="mt-2 max-w-md text-paper/65">{p.desc}</p></div>
                <span className="mt-1 hidden rounded-full border border-current/20 px-3 py-1 text-xs sm:inline-block">Visitar ↗</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
