import { drawStyle, diagramStroke, focusStroke, labelText, titleText } from './diagram-styles'
import type { DiagramProps } from '../../types'

export function CleanArchitectureDiagram({ draw }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 280" className="h-auto w-full" role="img" aria-label="Clean Architecture: four concentric layers, dependencies point inward">
      <rect x={30} y={40} width={340} height={210} rx={10} pathLength={1} style={drawStyle(draw, 0)} {...diagramStroke} />
      <rect x={80} y={70} width={240} height={150} rx={10} pathLength={1} style={drawStyle(draw, 120)} {...diagramStroke} />
      <rect x={130} y={100} width={140} height={90} rx={10} pathLength={1} style={drawStyle(draw, 240)} {...diagramStroke} />
      <rect x={175} y={125} width={50} height={40} rx={6} pathLength={1} style={drawStyle(draw, 360)} {...focusStroke} />

      <text x={200} y={60} textAnchor="middle" style={titleText}>Presentation</text>
      <text x={200} y={90} textAnchor="middle" style={labelText}>Application · CQRS · MediatR</text>
      <text x={200} y={120} textAnchor="middle" style={labelText}>Infrastructure</text>
      <text x={200} y={150} textAnchor="middle" style={{ ...titleText, fill: 'var(--color-coral)' }}>Domain</text>

      {[58, 88, 118, 148].map((y, i) => (
        <g key={y}>
          <line x1={20} y1={y} x2={28} y2={y} pathLength={1} style={drawStyle(draw, 480 + i * 80)} {...focusStroke} />
          <polyline points="25,44 31,50 25,56" pathLength={1} style={drawStyle(draw, 480 + i * 80)} {...focusStroke} transform={`translate(0 ${y - 50})`} />
        </g>
      ))}
      <text x={14} y={170} textAnchor="middle" transform="rotate(-90 14 170)" style={labelText}>dependencies inward</text>
    </svg>
  )
}
