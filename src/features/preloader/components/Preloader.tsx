import { motion } from 'motion/react'
import { bootSequence } from '../constants/bootSequence'
import { useBootSequence } from '../hooks/useBootSequence'
import type { PreloaderProps } from '../types'

const EASE = [0.22, 1, 0.36, 1] as const

export function Preloader({ onComplete }: PreloaderProps) {
  const { count } = useBootSequence(onComplete)

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center bg-ink"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      style={{ willChange: 'opacity' }}
    >
      <div className="w-full max-w-[42rem] px-6 md:px-12 lg:px-20">
        <div className="mb-4 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-paper-faint">
          assem-omar.api · boot
        </div>
        <div>
          {bootSequence.slice(0, count).map((line, i) => (
            <div
              key={i}
              className="flex items-baseline gap-3 font-mono text-[0.8125rem] leading-[1.7]"
            >
              <span className="text-paper-faint">[{line.time}]</span>
              <span className={line.ready ? 'text-coral' : 'text-paper-dim'}>
                {line.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
