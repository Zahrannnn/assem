import type { ContactItemProps } from '../types'

export function ContactItem({ label, value, icon, action, link }: ContactItemProps) {
  const content = (
    <div className="flex items-center gap-4 py-5 transition-colors hover:bg-ink-raised/40">
      <span className="text-paper-faint">{icon}</span>
      <span className="w-20 font-mono text-[0.75rem] uppercase tracking-[0.15em] text-paper-faint">
        {label}
      </span>
      <span className="flex-1 text-paper">{value}</span>
      {action}
    </div>
  )

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    )
  }
  return content
}
