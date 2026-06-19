import type { ComponentType } from 'react'
import type { Project } from '../profile'

export interface DiagramProps {
  draw: boolean
}

export type DiagramComponent = ComponentType<DiagramProps>

export interface ProjectSpreadProps {
  project: Project
  index: number
  Diagram: DiagramComponent
}
