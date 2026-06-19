import { MONTHS } from '../constants/months'

export function formatDate(date: string): string {
  if (date === 'present') return 'Present'
  const [year, month] = date.split('-')
  if (!month) return year
  return `${MONTHS[parseInt(month, 10) - 1]} ${year}`
}

export function periodLabel(start: string, end?: string): string {
  const startLabel = formatDate(start)
  const endLabel = end ? formatDate(end) : 'Present'
  return `${startLabel} to ${endLabel}`
}
