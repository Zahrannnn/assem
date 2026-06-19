import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../../../components/Reveal'
import { useSelfDraw } from '../hooks/useSelfDraw'
import type { ProjectSpreadProps } from '../types'

export function ProjectSpread({ project, index, Diagram }: ProjectSpreadProps) {
  const { ref, draw } = useSelfDraw<HTMLDivElement>()
  const reduce = useReducedMotion()
  const figureRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ['start end', 'end start'],
  })
  const figureY = useTransform(scrollYProgress, [0, 1], [50, -50])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.6, 0])

  const flip = index % 2 === 1

  return (
    <article ref={ref} className="grid min-h-[88vh] grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20">
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <div className="flex items-center gap-3 font-mono text-[0.75rem] text-paper-faint">
          <span className="text-coral">{project.id}</span>
          <span>/</span>
          <span>{project.role}</span>
        </div>

        <h3 className="mt-5 text-[clamp(1.5rem,3vw,2.25rem)] font-500 leading-[1.1] text-paper">
          {project.title}
        </h3>

        <p className="mt-4 font-mono text-[0.8125rem] leading-[1.5] text-paper-dim">
          {project.stack}
        </p>

        <p className="mt-5 max-w-[60ch] text-[0.9375rem] leading-[1.6] text-paper-dim">
          {project.description}
        </p>

        {project.impact && (
          <p className="mt-6 max-w-[55ch] bg-coral/5 px-5 py-4 text-[1rem] leading-[1.5] text-paper">
            {project.impact}
          </p>
        )}

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.15em] text-paper-dim"
          >
            <span className="relative">
              View source
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-coral transition-all duration-300 group-hover:w-full" />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-coral" aria-hidden />
          </a>
        )}
      </Reveal>

      <div ref={figureRef} className={flip ? 'lg:order-1' : ''}>
        <div className="relative">
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              opacity: reduce ? 0.3 : glowOpacity,
              background: 'radial-gradient(circle, oklch(68% 0.15 25 / 0.15) 0%, oklch(68% 0.15 25 / 0) 60%)',
            }}
            aria-hidden
          />
          <motion.figure
            className="relative"
            style={reduce ? {} : { y: figureY, willChange: 'transform' }}
          >
            <div className="absolute -left-2 -top-3 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-paper-faint">
              fig. {project.id}
            </div>
            <Diagram draw={draw} />
            <figcaption className="mt-3 font-mono text-[0.75rem] text-paper-faint">
              {project.title}: architecture
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </article>
  )
}
