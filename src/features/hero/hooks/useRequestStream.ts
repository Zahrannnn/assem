import { useState, useEffect } from 'react'
import { useReducedMotion } from 'motion/react'
import { apiLog } from '../constants/apiLog'
import type { ApiLogEntry } from '../types'

const LINE_INTERVAL = 240
const BUFFER_SIZE = 20

export function useRequestStream(active: boolean) {
  const reduce = useReducedMotion()
  const [lines, setLines] = useState<ApiLogEntry[]>([])

  useEffect(() => {
    if (!active || reduce) return

    let i = 0
    const interval = setInterval(() => {
      setLines((prev) => {
        const next = [...prev, apiLog[i % apiLog.length]]
        i++
        return next.slice(-BUFFER_SIZE)
      })
    }, LINE_INTERVAL)
    return () => clearInterval(interval)
  }, [active, reduce])

  const displayLines = reduce && active ? apiLog.slice(-BUFFER_SIZE) : lines

  return { lines: displayLines }
}
