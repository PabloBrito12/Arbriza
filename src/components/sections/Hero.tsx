import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

const Logo3D = lazy(() => import('./Logo3D'))

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [load3d, setLoad3d] = useState(false)
  const isInView = useInView(ref, { once: false, amount: 0.25 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.82, 0.68]), { stiffness: 90, damping: 24 })
  const opacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.72, 0.08])

  useEffect(() => {
    if (reduceMotion) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (connection?.saveData || connection?.effectiveType === '2g' || connection?.effectiveType === 'slow-2g') return

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(() => setLoad3d(true), { timeout: 1400 })
      return () => idleWindow.cancelIdleCallback?.(idleId)
    }
    const timer = window.setTimeout(() => setLoad3d(true), 500)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <section ref={ref} id="inicio" className={`hero relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-16 pt-28 md:px-12 md:py-24 ${isInView ? 'hero--active' : ''}`}>
      <div className="hero__atmosphere" aria-hidden="true"><span className="hero__light-trail hero__light-trail--one" /><span className="hero__light-trail hero__light-trail--two" /></div>
      <motion.div className="hero__stage relative z-10 flex w-full flex-col items-center text-center" style={reduceMotion ? undefined : { scale, opacity }}>
        <motion.div
          className="hero__mark-wrap"
          initial={false}
          animate={reduceMotion ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0.12, scale: 0.84, filter: 'blur(16px)' }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          role="img"
          aria-label="Isotipo tridimensional de Arbriza"
        >
          {load3d && !reduceMotion ? (
            <Suspense fallback={<img className="hero__fallback" src="/icons/logo_blanco.svg" alt="" fetchPriority="high" />}>
              <Logo3D active={isInView} reducedMotion={false} />
            </Suspense>
          ) : <img className="hero__fallback" src="/icons/logo_blanco.svg" alt="" fetchPriority="high" />}
        </motion.div>

        <motion.div className="hero__message" initial={false} animate={reduceMotion ? { opacity: 1, y: 0 } : isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }} transition={reduceMotion ? { duration: 0 } : { duration: 0.65, delay: isInView ? 0.38 : 0 }}>
          <p className="hero__kicker mb-5 text-[.65rem] font-semibold uppercase tracking-[0.25em]">Agencia digital · El Salvador</p>
          <h1 className="text-[clamp(2rem,3.4vw,3.35rem)] font-semibold leading-[1.04] tracking-[-.065em] text-white">Experiencias digitales.<br /><span className="hero__headline-accent">Más allá de lo esperado.</span></h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/65 md:text-base">Transformamos ideas en experiencias digitales memorables.</p>
          <a href="/contacto" className="hero__primary mt-8 inline-flex rounded-sm px-6 py-3.5 text-sm font-bold transition">Creemos algo juntos</a>
        </motion.div>
      </motion.div>
    </section>
  )
}
