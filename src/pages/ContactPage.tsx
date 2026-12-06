import Contact from '../components/sections/Contact'
import Faq from '../components/sections/Faq'

export default function ContactPage() {
  return <>
    <div className="page-heading px-6 pb-8 pt-36 md:px-12 md:pb-10 md:pt-44">
      <div className="section-shell">
        <p className="eyebrow mb-5">Hablemos de tu proyecto</p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[.94] tracking-[-.065em] md:text-7xl">Una buena idea<br />merece un gran comienzo.</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">Cuéntanos qué quieres lograr y encontraremos el siguiente paso contigo.</p>
      </div>
    </div>
    <Contact />
    <Faq />
  </>
}
