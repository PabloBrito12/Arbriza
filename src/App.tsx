import { lazy, Suspense, useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CookieNotice from './components/common/CookieNotice'
import AIChat from './components/common/AIChat'

const HomePage = lazy(() => import('./pages/HomePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

const pageMetadata = {
  home: {
    title: 'Arbriza Agency — Experiencias digitales que impulsan marcas',
    description: 'Diseño web, desarrollo y experiencias digitales para negocios que quieren crecer. Estudio digital independiente en El Salvador.',
  },
  projects: {
    title: 'Proyectos y proceso — Arbriza Agency',
    description: 'Explora proyectos de diseño web y conoce cómo trabajamos en Arbriza Agency.',
  },
  contact: {
    title: 'Hablemos de tu proyecto — Arbriza Agency',
    description: 'Cuéntanos qué quieres lograr. Hablemos de tu próximo proyecto digital.',
  },
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const route = path === '/proyectos' ? 'projects' : path === '/contacto' ? 'contact' : 'home'
  const metadata = pageMetadata[route]
  const page = route === 'projects' ? <ProjectsPage /> : route === 'contact' ? <ContactPage /> : <HomePage />

  useEffect(() => {
    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', metadata.description)
  }, [metadata])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main><Suspense fallback={<div className="min-h-[30vh]" aria-live="polite" />}>{page}</Suspense></main>
      <Footer />
      <CookieNotice />
      <AIChat />
    </MotionConfig>
  )
}
