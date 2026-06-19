import { drawStyle, diagramStroke, focusStroke, labelText, titleText } from './diagram-styles'
import type { DiagramProps } from '../../types'

const stages = [
  { x: 20, label: 'Documents', focus: false },
  { x: 110, label: 'Chunker', focus: false },
  { x: 200, label: 'OpenAI', focus: false, sub: 'Embeddings' },
  { x: 290, label: 'ChromaDB', focus: true, cylinder: true },
  { x: 380, label: 'Retrieval', focus: false },
]

export function RagPipelineDiagram({ draw }: DiagramProps) {
  return (
    <svg viewBox="0 0 470 280" className="h-auto w-full" role="img" aria-label="RAG pipeline: documents to chunker to OpenAI embeddings to ChromaDB to semantic retrieval to a context-restricted LLM to answer">
      {stages.map((s, i) => {
        if (s.cylinder) {
          return (
            <g key={s.label}>
              <ellipse cx={s.x + 35} cy={90} rx={35} ry={11} pathLength={1} style={drawStyle(draw, i * 140)} {...focusStroke} />
              <line x1={s.x} y1={90} x2={s.x} y2={130} pathLength={1} style={drawStyle(draw, i * 140)} {...focusStroke} />
              <line x1={s.x + 70} y1={90} x2={s.x + 70} y2={130} pathLength={1} style={drawStyle(draw, i * 140)} {...focusStroke} />
              <path d={`M${s.x} 130 A35 11 0 0 0 ${s.x + 70} 130`} pathLength={1} style={drawStyle(draw, i * 140)} {...focusStroke} />
              <text x={s.x + 35} y={112} textAnchor="middle" style={{ ...titleText, fill: 'var(--color-coral)' }}>ChromaDB</text>
            </g>
          )
        }
        const stroke = s.focus ? focusStroke : diagramStroke
        return (
          <g key={s.label}>
            <rect x={s.x} y={75} width={70} height={50} rx={6} pathLength={1} style={drawStyle(draw, i * 140)} {...stroke} />
            <text x={s.x + 35} y={100} textAnchor="middle" style={titleText}>{s.label}</text>
            {s.sub && <text x={s.x + 35} y={113} textAnchor="middle" style={labelText}>{s.sub}</text>}
          </g>
        )
      })}

      {[90, 180, 270, 360].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={100} x2={x + 8} y2={100} pathLength={1} style={drawStyle(draw, 700 + i * 80)} {...focusStroke} />
          <polyline points={`${x + 4},96 ${x + 10},100 ${x + 4},104`} pathLength={1} style={drawStyle(draw, 700 + i * 80)} {...focusStroke} />
        </g>
      ))}

      <line x1={235} y1={125} x2={235} y2={170} pathLength={1} style={drawStyle(draw, 1100)} {...diagramStroke} />
      <polyline points="231,166 235,172 239,166" pathLength={1} style={drawStyle(draw, 1100)} {...diagramStroke} />

      <rect x={150} y={180} width={170} height={50} rx={6} pathLength={1} style={drawStyle(draw, 1200)} {...focusStroke} />
      <text x={235} y={202} textAnchor="middle" style={{ ...titleText, fill: 'var(--color-coral)' }}>LLM</text>
      <text x={235} y={216} textAnchor="middle" style={labelText}>context-restricted</text>

      <line x1={320} y1={205} x2={360} y2={205} pathLength={1} style={drawStyle(draw, 1320)} {...focusStroke} />
      <polyline points="356,201 362,205 356,209" pathLength={1} style={drawStyle(draw, 1320)} {...focusStroke} />
      <text x={410} y={208} textAnchor="middle" style={titleText}>Answer</text>
    </svg>
  )
}
