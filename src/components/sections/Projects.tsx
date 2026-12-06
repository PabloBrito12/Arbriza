import Reveal from '../common/Reveal'
import { projects } from '../../data/content'

export default function Projects({ showAllLink = false }: { showAllLink?: boolean }) {
  return (
    <section id="proyectos" className="projects px-6 py-24 md:px-12 md:py-32">
      <div className="section-shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow mb-5">Trabajo seleccionado</p><h2 className="max-w-3xl text-5xl font-semibold leading-[.94] tracking-[-.065em] md:text-7xl">Ideas que ya viven<br />en digital.</h2></div>
            <p className="max-w-sm text-base leading-relaxed text-white/65 md:text-lg">Cada proyecto empieza escuchando. El resultado: una experiencia online pensada para su marca y su gente.</p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-8">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 0.08}>
              <a href={project.url} target="_blank" rel="noreferrer" className="project-card group block">
                <div className="project-card__art">
                  <img src={project.image} alt={project.imageAlt} loading={showAllLink ? 'lazy' : 'eager'} style={{ objectPosition: project.imagePosition }} />
                  <span className="project-card__index">0{i + 1} / Proyecto</span>
                  <span className="project-card__wordmark">{project.name}</span>
                  <span className="project-card__meta"><span>{project.services.join(' · ')}</span><span className="font-semibold tracking-normal normal-case">Visitar sitio</span></span>
                </div>
                <div className="flex items-start justify-between gap-4 pt-5">
                  <div><p className="project-card__category text-xs font-bold uppercase tracking-[.16em]">{project.category}</p><h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">{project.name}</h3><p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">{project.desc}</p></div>
                  <span aria-hidden="true" className="mt-1 hidden whitespace-nowrap text-xs text-white/55 sm:block">Visitar sitio</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        {showAllLink && <div className="mt-10 flex justify-end"><a href="/proyectos" className="border-b border-cyan/50 pb-2 text-sm font-semibold transition-colors hover:text-cyan">Ver proyectos y proceso</a></div>}
      </div>
    </section>
  )
}
