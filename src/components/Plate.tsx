export function Plate({ id, children }: { id: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-paper-faint">
      <span>PL.{id}</span>
      {children && <span className="text-paper-faint/70">{children}</span>}
    </div>
  )
}
