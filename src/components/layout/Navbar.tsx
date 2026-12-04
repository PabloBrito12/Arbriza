import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import isotipo from '../../assets/isotipo.svg'

const ids = nav.map(([, id]) => id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-ink/80 backdrop-blur-lg' : ''}`}>
      <nav aria-label="Principal" className="flex items-center justify-between px-6 py-4 md:px-12">
        <a href="#inicio" aria-label="Arbriza, inicio" className="brand-lockup"><img src={isotipo} alt="" className="h-7 w-auto" /><span>arbriza<span className="brand-dot">.</span></span></a>
        <ul className="hidden items-center gap-8 text-sm lg:flex">
          {nav.map(([label, id]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                className={`transition-colors hover:text-paper ${active === id ? 'text-paper' : 'text-paper/50'}`}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="#contacto" className="hidden rounded-full bg-violet px-5 py-2.5 text-sm font-semibold transition hover:bg-indigo lg:block">Hablemos de tu proyecto</a>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="flex flex-col gap-5 px-6 pb-8 font-serif text-2xl lg:hidden">
          {nav.map(([label, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>)}
          <li><a href="#contacto" onClick={() => setOpen(false)} className="text-violet">Hablemos de tu proyecto →</a></li>
        </ul>
      )}
    </header>
  )
}
