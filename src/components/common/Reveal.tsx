import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: false, amount: 0.12, margin: '-48px 0px -48px 0px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      data-reveal="true"
      data-in-view={inView}
      initial={false}
      animate={reduceMotion ? { opacity: 1, y: 0 } : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.7, delay: inView ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
