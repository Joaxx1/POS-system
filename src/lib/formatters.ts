import type { Dimensions } from '../types'

export const TAX_RATE = 0.08 // 8%

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100)
}

export function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString))
}

export function formatDimensions(dimensions: Dimensions): string {
  const { w, h, depth } = dimensions
  if (depth) return `${w}" × ${h}" × ${depth}"`
  return `${w}" × ${h}"`
}
