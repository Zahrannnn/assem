import { useState, useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { bootSequence, LINE_INTERVAL, HOLD_DURATION } from '../constants/bootSequence'

export function useBootSequence(onComplete: () => void) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? bootSequence.length : 0)
  const onCompleteRef = useRef(onComplete)
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    onCompleteRef.current = onComplete
  })

  useEffect(() => {
    if (reduce) {
      const timer = setTimeout(() => onCompleteRef.current(), 500)
      return () => clearTimeout(timer)
    }

    let i = 0
    const interval = setInterval(() => {
      i++
      setCount(i)
      if (i >= bootSequence.length) {
        clearInterval(interval)
        holdTimerRef.current = setTimeout(() => onCompleteRef.current(), HOLD_DURATION)
      }
    }, LINE_INTERVAL)

    return () => {
      clearInterval(interval)
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current)
    }
  }, [reduce])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return { count }
}
