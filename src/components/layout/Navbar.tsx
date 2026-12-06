import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'

const logo = '/icons/logo_blanco.svg'
const homeSections = ['inicio', 'nosotros', 'servicios', 'proyectos']
const projectSections = ['proyectos', 'proceso']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const homeActive = useActiveSection(homeSections)
  const projectActive = useActiveSection(projectSections)
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const active = path === '/proyectos'
    ? projectActive
    : path === '/contacto' ? 'contacto' : homeActive

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled && !open ? 'bg-ink/90 backdrop-blur-lg' : ''}`}>
      <nav aria-label="Principal" className={`section-shell flex items-center justify-between px-6 py-4 md:px-12 ${open ? 'bg-ink/90 backdrop-blur-md' : ''}`}>
        <a href="/" aria-label="Arbriza, inicio" className="brand-lockup"><img src={logo} alt="" className="h-7 w-auto" /><span>arbriza<span className="brand-dot">.</span></span></a>
        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {nav.map(([label, href]) => (
            <li key={href}>
              <a href={href} aria-current={active === (href === '/' ? 'inicio' : href.split('#').pop()) ? 'page' : undefined}
                className={`transition-colors hover:text-cyan ${active === (href === '/' ? 'inicio' : href.split('#').pop()) ? 'text-paper' : 'text-paper/65'}`}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="/contacto" className="hidden rounded-full bg-cyan px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-white lg:block">Hablemos de tu proyecto</a>
        <button className="rounded-full p-2 transition hover:text-cyan lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-navigation" className="flex flex-col gap-5 border-t border-white/10 bg-ink/90 px-6 pb-8 pt-6 font-serif text-2xl backdrop-blur-md lg:hidden">
          {nav.map(([label, href]) => <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>)}
          <li><a href="/contacto" onClick={() => setOpen(false)} className="text-cyan">Hablemos de tu proyecto</a></li>
        </ul>
      )}
    </header>
  )
}
