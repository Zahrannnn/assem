import { drawStyle, diagramStroke, focusStroke, labelText, titleText } from './diagram-styles'
import type { DiagramProps } from '../../types'

export function ClientServerDiagram({ draw }: DiagramProps) {
  return (
    <svg viewBox="0 0 420 280" className="h-auto w-full" role="img" aria-label="Sport Club system: Angular client and ASP.NET Core API connected by JWT, backed by SQL Server">
      <rect x={30} y={70} width={130} height={130} rx={8} pathLength={1} style={drawStyle(draw, 0)} {...diagramStroke} />
      <text x={95} y={90} textAnchor="middle" style={titleText}>Angular Client</text>
      <text x={95} y={120} textAnchor="middle" style={labelText}>Route Guards</text>
      <text x={95} y={140} textAnchor="middle" style={labelText}>Reactive Forms</text>
      <text x={95} y={160} textAnchor="middle" style={labelText}>HTTP Interceptor</text>

      <rect x={260} y={70} width={130} height={130} rx={8} pathLength={1} style={drawStyle(draw, 120)} {...diagramStroke} />
      <text x={325} y={90} textAnchor="middle" style={titleText}>ASP.NET Core API</text>
      <text x={325} y={120} textAnchor="middle" style={labelText}>Controllers</text>
      <text x={325} y={140} textAnchor="middle" style={labelText}>EF Core · UoW</text>
      <text x={325} y={160} textAnchor="middle" style={labelText}>AutoMapper</text>

      <line x1={160} y1={130} x2={260} y2={130} pathLength={1} style={drawStyle(draw, 240)} {...focusStroke} />
      <polyline points="252,124 262,130 252,136" pathLength={1} style={drawStyle(draw, 240)} {...focusStroke} />
      <text x={210} y={122} textAnchor="middle" style={{ ...titleText, fill: 'var(--color-coral)' }}>JWT</text>

      <g style={drawStyle(draw, 360)}>
        <ellipse cx={325} cy={225} rx={42} ry={12} pathLength={1} style={drawStyle(draw, 360)} {...diagramStroke} />
        <line x1={283} y1={225} x2={283} y2={255} pathLength={1} style={drawStyle(draw, 360)} {...diagramStroke} />
        <line x1={367} y1={225} x2={367} y2={255} pathLength={1} style={drawStyle(draw, 360)} {...diagramStroke} />
        <path d="M283 255 A42 12 0 0 0 367 255" pathLength={1} style={drawStyle(draw, 360)} {...diagramStroke} />
      </g>
      <text x={325} y={240} textAnchor="middle" style={labelText}>SQL Server</text>
      <line x1={325} y1={200} x2={325} y2={213} pathLength={1} style={drawStyle(draw, 480)} {...diagramStroke} />
    </svg>
  )
}
