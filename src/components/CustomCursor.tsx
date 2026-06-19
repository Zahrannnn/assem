import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isFinePointer =
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches

export function CustomCursor() {
  const [enabled] = useState(
    () => !prefersReducedMotion && isFinePointer
  )
  const [hovering, setHovering] = useState(false)
  const [down, setDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target as HTMLElement
      setHovering(!!el.closest('a, button, [data-cursor="hover"]'))
    }
    const downHandler = () => setDown(true)
    const upHandler = () => setDown(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', downHandler)
    window.addEventListener('mouseup', upHandler)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', downHandler)
      window.removeEventListener('mouseup', upHandler)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[200] hidden md:block"
      style={{ x: sx, y: sy }}
      aria-hidden
    >
      <motion.div
        className="-ml-1 -mt-1 rounded-full"
        animate={{
          width: hovering ? 36 : 8,
          height: hovering ? 36 : 8,
          borderWidth: hovering ? 1 : 0,
          backgroundColor: hovering ? 'oklch(0% 0 0 / 0)' : 'var(--color-coral)',
          scale: down ? 0.7 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        style={{
          borderColor: 'var(--color-coral)',
          borderStyle: 'solid',
        }}
      />
    </motion.div>
  )
}
