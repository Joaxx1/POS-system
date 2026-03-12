export type Medium =
  | 'oil'
  | 'watercolor'
  | 'acrylic'
  | 'pastel'
  | 'charcoal'
  | 'ink'
  | 'mixed_media'
  | 'sculpture'
  | 'photography'
  | 'digital'
  | 'other'

export type Category =
  | 'painting'
  | 'drawing'
  | 'print'
  | 'photograph'
  | 'sculpture'
  | 'textile'
  | 'digital'
  | 'other'

export type PaymentMethod = 'cash' | 'card'

export interface Dimensions {
  w: number
  h: number
  depth?: number
}

export interface Artwork {
  id: string
  title: string
  artistName: string
  price: number // integer cents
  medium: Medium
  category: Category
  dimensions: Dimensions
  stock: number
  description?: string
  imageUrl?: string
  createdAt: string
  updatedAt: string
}

export interface LineItem {
  artworkId: string
  title: string
  artistName: string
  priceAtSale: number // integer cents, denormalized
  quantity: number
}

export interface Cart {
  items: LineItem[]
}

export interface Sale {
  id: string
  items: LineItem[]
  subtotal: number // cents
  tax: number // cents
  total: number // cents
  paymentMethod: PaymentMethod
  completedAt: string
  receiptNumber: string
}
