import { MotionConfig } from 'motion/react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Intro from './components/sections/Intro'
import Services from './components/sections/Services'
import Projects from './components/sections/Projects'
import Process from './components/sections/Process'
import Team from './components/sections/Team'
import Faq from './components/sections/Faq'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Projects />
        <Process />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
