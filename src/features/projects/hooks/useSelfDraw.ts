import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useSelfDraw<T extends HTMLElement = HTMLDivElement>(
  rootMargin = '0px 0px -15% 0px'
) {
  const ref = useRef<T>(null)
  const [draw, setDraw] = useState(prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setDraw(true)
            observer.disconnect()
          }
        }
      },
      { rootMargin, threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return { ref, draw }
}
