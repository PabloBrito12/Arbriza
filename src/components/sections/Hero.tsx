import { motion, useScroll, useTransform } from 'motion/react'

const words = 'Ideas que merecen existir en grande.'.split(' ')

export default function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 90])

  return (
    <section id="inicio" className="hero relative flex min-h-[92svh] items-end overflow-hidden px-6 pb-12 pt-32 md:px-12 md:pb-16">
      <video className="hero__video" autoPlay muted loop playsInline aria-hidden="true">
        <source src="https://videos.pexels.com/video-files/3130284/3130284-hd_1920_1080_30fps.mp4" type="video/mp4" />
      </video>
      <div className="hero__shade" />
      <motion.div style={{ y }} className="hero__content relative z-10 w-full">
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-white/75">Arbriza — Estudio digital independiente</p>
        <h1 className="max-w-6xl font-serif text-[clamp(3.4rem,10vw,9.5rem)] leading-[.88] tracking-[-.065em] text-white">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
              <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }} className="mt-8 max-w-xl text-lg text-white/75 md:text-xl">
          Diseñamos y desarrollamos experiencias digitales para marcas con algo que decir.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }} className="mt-10 flex flex-wrap gap-4">
          <a href="#proyectos" className="rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-ink">Ver proyectos</a>
          <a href="#contacto" className="rounded-full bg-[#d7ff64] px-7 py-3.5 font-semibold text-ink transition hover:bg-white">Hablemos</a>
        </motion.div>
        <div className="mt-20 flex items-end justify-between border-t border-white/25 pt-4 text-xs uppercase tracking-[.2em] text-white/65"><span>El Salvador · Trabajamos en todas partes</span><a href="#nosotros" className="hidden md:block">Desliza para explorar ↓</a><span>01 / 04</span></div>
      </motion.div>
    </section>
  )
}
