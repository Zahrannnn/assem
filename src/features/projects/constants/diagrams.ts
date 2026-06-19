import { CleanArchitectureDiagram } from '../components/diagrams/CleanArchitectureDiagram'
import { ClientServerDiagram } from '../components/diagrams/ClientServerDiagram'
import { HubStarDiagram } from '../components/diagrams/HubStarDiagram'
import { RagPipelineDiagram } from '../components/diagrams/RagPipelineDiagram'
import type { DiagramComponent } from '../types'

export const diagrams: Record<string, DiagramComponent> = {
  '01': CleanArchitectureDiagram,
  '02': ClientServerDiagram,
  '03': HubStarDiagram,
  '04': RagPipelineDiagram,
}
