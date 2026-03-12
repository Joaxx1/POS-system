import { Badge } from '../ui/Badge'
import type { Medium, Category } from '../../types'

const mediumLabels: Record<Medium, string> = {
  oil: 'Oil',
  watercolor: 'Watercolor',
  acrylic: 'Acrylic',
  pastel: 'Pastel',
  charcoal: 'Charcoal',
  ink: 'Ink',
  mixed_media: 'Mixed Media',
  sculpture: 'Sculpture',
  photography: 'Photography',
  digital: 'Digital',
  other: 'Other',
}

const categoryLabels: Record<Category, string> = {
  painting: 'Painting',
  drawing: 'Drawing',
  print: 'Print',
  photograph: 'Photograph',
  sculpture: 'Sculpture',
  textile: 'Textile',
  digital: 'Digital',
  other: 'Other',
}

export function MediumBadge({ medium }: { medium: Medium }) {
  return <Badge variant="info">{mediumLabels[medium]}</Badge>
}

export function CategoryBadge({ category }: { category: Category }) {
  return <Badge variant="default">{categoryLabels[category]}</Badge>
}

export function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <Badge variant="danger">Out of Stock</Badge>
  if (stock <= 2) return <Badge variant="warning">Low Stock ({stock})</Badge>
  return <Badge variant="success">In Stock ({stock})</Badge>
}

export { mediumLabels, categoryLabels }
