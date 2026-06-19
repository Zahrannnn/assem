export interface BootLine {
  time: string
  message: string
  ready?: boolean
}

export interface PreloaderProps {
  onComplete: () => void
}
