import { Check, Copy } from 'lucide-react'
import type { CopyButtonProps } from '../types'

export function CopyButton({ copied, onClick }: CopyButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 font-mono text-[0.75rem] uppercase tracking-[0.1em] text-paper-dim transition-colors hover:text-coral"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-coral" aria-hidden />
          <span className="text-coral">copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden />
          <span>copy</span>
        </>
      )}
    </button>
  )
}
