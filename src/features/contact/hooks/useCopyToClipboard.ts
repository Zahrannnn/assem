import { useCallback, useState } from 'react'

export function useCopyToClipboard(resetDelay = 2000) {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = useCallback(
    (text: string, label: string) => {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(label)
        setTimeout(() => setCopied(null), resetDelay)
      })
    },
    [resetDelay]
  )

  return { copied, copy }
}
