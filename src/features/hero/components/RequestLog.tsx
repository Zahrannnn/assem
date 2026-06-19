import { useRequestStream } from '../hooks/useRequestStream'
import type { ApiLogEntry, RequestLogProps } from '../types'

export function RequestLog({ active }: RequestLogProps) {
  const { lines } = useRequestStream(active)

  return (
    <div
      className="h-[140px] overflow-hidden md:h-[180px]"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%)',
      }}
    >
      <div className="flex h-full flex-col justify-end">
        {lines.map((entry: ApiLogEntry, i: number) => (
          <div
            key={i}
            className="flex items-baseline gap-2 whitespace-nowrap font-mono text-[0.75rem] leading-[1.6] md:text-[0.8125rem]"
          >
            <span className="w-10 shrink-0 text-coral md:w-12">{entry.method}</span>
            <span className="flex-1 truncate text-paper-dim">{entry.path}</span>
            <span className="w-8 shrink-0 text-right text-paper-faint">{entry.status}</span>
            <span className="w-12 shrink-0 text-right text-paper-faint md:w-14">{entry.ms}ms</span>
          </div>
        ))}
      </div>
    </div>
  )
}
