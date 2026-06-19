import type { CSSProperties } from 'react'

export function drawStyle(draw: boolean, delay = 0): CSSProperties {
  return {
    strokeDasharray: 1,
    strokeDashoffset: draw ? 0 : 1,
    transition: `stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
  }
}

export const diagramStroke = {
  fill: 'none',
  stroke: 'var(--color-rule)',
  strokeWidth: 1.25,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const focusStroke = {
  fill: 'none',
  stroke: 'var(--color-coral)',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const labelText = {
  fill: 'var(--color-paper-dim)',
  fontFamily: 'var(--font-mono)',
  fontSize: 9,
  letterSpacing: '0.04em',
}

export const titleText = {
  fill: 'var(--color-paper)',
  fontFamily: 'var(--font-mono)',
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: '0.02em',
}
