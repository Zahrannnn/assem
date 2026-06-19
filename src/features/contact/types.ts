import type { ReactNode } from 'react'

export interface ContactItemProps {
  label: string
  value: string
  icon: ReactNode
  link?: string
  action?: ReactNode
}

export interface CopyButtonProps {
  copied: boolean
  onClick: () => void
}

export interface ContactChannel {
  label: string
  value: string
  icon: ReactNode
  link?: string
  copyable?: boolean
}
