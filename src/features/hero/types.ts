export interface ApiLogEntry {
  method: string
  path: string
  status: number
  ms: number
}

export interface HeroProps {
  started: boolean
}

export interface RequestLogProps {
  active: boolean
}
