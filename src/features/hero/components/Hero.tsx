import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cv } from '../../profile'
import { RequestLog } from './RequestLog'
import type { HeroProps } from '../types'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero({ started }: HeroProps) {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const nameWords = cv.person.name.split(' ')
  const show = started || reduce

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-6 pt-28 pb-10 md:px-12 md:pb-12 lg:px-20"
    >
      <motion.div
        style={reduce ? {} : { y: contentY, opacity: contentOpacity, willChange: 'transform, opacity' }}
        className="flex flex-1 flex-col justify-center"
      >
        <motion.div
          initial={reduce ? {} : { opacity: 0 }}
          animate={show ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-paper-faint"
        >
          PL.00 / cover
        </motion.div>

        <h1 className="mt-8 text-[clamp(3.5rem,12vw,9.5rem)] font-700 leading-[0.88] tracking-[-0.02em] text-paper">
          {nameWords.map((word, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className={`block ${i === 0 ? 'font-serif' : 'font-display'}`}
                style={i === 0 ? { fontOpticalSizing: 'auto' } : undefined}
                initial={reduce ? {} : { y: '110%' }}
                animate={show ? { y: 0 } : { y: '110%' }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.3 + i * 0.15 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-8 h-px origin-left bg-coral"
          initial={reduce ? {} : { scaleX: 0 }}
          animate={show ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.8 }}
          aria-hidden
        />

        <motion.p
          className="mt-6 font-mono text-[0.8125rem] uppercase tracking-[0.18em] text-paper-dim md:text-[0.9375rem]"
          initial={reduce ? {} : { opacity: 0 }}
          animate={show ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 1.0 }}
        >
          {cv.person.role} · {cv.person.location} · available for hire
        </motion.p>
      </motion.div>

      <motion.div
        initial={reduce ? {} : { opacity: 0 }}
        animate={show ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 1.2 }}
        className="relative z-10 border-t border-rule pt-5"
      >
        <div className="mb-3 flex items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.15em] text-paper-faint">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden />
          live traffic · endpoints shipped
        </div>
        <RequestLog active={started} />
      </motion.div>
    </section>
  )
}
