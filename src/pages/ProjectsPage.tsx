import Projects from '../components/sections/Projects'
import Process from '../components/sections/Process'

export default function ProjectsPage() {
  return <>
    <div className="page-heading px-6 pb-12 pt-36 md:px-12 md:pb-16 md:pt-44">
      <div className="section-shell">
        <p className="eyebrow mb-5">Selección de proyectos</p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-[.94] tracking-[-.065em] md:text-7xl">Diseño con intención.<br />Experiencias que conectan.</h1>
      </div>
    </div>
    <Projects />
    <Process />
  </>
}
