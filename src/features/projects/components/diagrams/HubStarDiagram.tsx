import { drawStyle, diagramStroke, focusStroke, labelText, titleText } from './diagram-styles'
import type { DiagramProps } from '../../types'

const spokes = [
  { x: 200, y: 45, label: 'Public', anchor: 'middle' as const },
  { x: 350, y: 155, label: 'Private DM', anchor: 'start' as const },
  { x: 200, y: 230, label: 'Group', anchor: 'middle' as const },
  { x: 50, y: 155, label: 'Presence', anchor: 'end' as const },
]

export function HubStarDiagram({ draw }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 270" className="h-auto w-full" role="img" aria-label="AdvancedChat: SignalR hub at center with spokes to Public, Private DM, Group, and Presence, persisted to SQL Server">
      {spokes.map((s, i) => (
        <line
          key={s.label}
          x1={200}
          y1={150}
          x2={s.x}
          y2={s.y}
          pathLength={1}
          style={drawStyle(draw, i * 100)}
          {...focusStroke}
        />
      ))}

      {spokes.map((s, i) => (
        <circle cx={s.x} cy={s.y} r={18} pathLength={1} style={drawStyle(draw, 400 + i * 80)} {...diagramStroke} />
      ))}
      {spokes.map((s) => (
        <text key={s.label} x={s.x} y={s.y + 3} textAnchor={s.anchor} style={labelText}>{s.label}</text>
      ))}

      <circle cx={200} cy={150} r={30} pathLength={1} style={drawStyle(draw, 0)} {...focusStroke} />
      <text x={200} y={148} textAnchor="middle" style={titleText}>SignalR</text>
      <text x={200} y={160} textAnchor="middle" style={titleText}>Hub</text>

      <g>
        <ellipse cx={200} cy={255} rx={34} ry={10} pathLength={1} style={drawStyle(draw, 720)} {...diagramStroke} />
        <line x1={166} y1={255} x2={166} y2={275} pathLength={1} style={drawStyle(draw, 720)} {...diagramStroke} />
        <line x1={234} y1={255} x2={234} y2={275} pathLength={1} style={drawStyle(draw, 720)} {...diagramStroke} />
        <path d="M166 275 A34 10 0 0 0 234 275" pathLength={1} style={drawStyle(draw, 720)} {...diagramStroke} />
      </g>
      <line x1={200} y1={180} x2={200} y2={245} pathLength={1} style={drawStyle(draw, 720)} {...diagramStroke} />
      <text x={200} y={268} textAnchor="middle" style={labelText}>SQL Server</text>
    </svg>
  )
}
