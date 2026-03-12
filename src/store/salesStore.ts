import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Sale, LineItem, PaymentMethod } from '../types'
import { TAX_RATE } from '../lib/formatters'
import { getItem, setItem } from '../lib/localStorage'

const RECEIPT_COUNTER_KEY = 'pos-receipt-counter'

function generateReceiptNumber(): string {
  const today = new Date()
  const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '')
  const counter = (getItem<number>(RECEIPT_COUNTER_KEY) ?? 0) + 1
  setItem(RECEIPT_COUNTER_KEY, counter)
  return `ART-${dateStr}-${String(counter).padStart(3, '0')}`
}

interface SalesStore {
  sales: Sale[]
  recordSale: (items: LineItem[], paymentMethod: PaymentMethod) => Sale
  getSale: (id: string) => Sale | undefined
}

export const useSalesStore = create<SalesStore>()(
  persist(
    (set, get) => ({
      sales: [],

      recordSale: (items, paymentMethod) => {
        const subtotal = items.reduce((sum, item) => sum + item.priceAtSale * item.quantity, 0)
        const tax = Math.round(subtotal * TAX_RATE)
        const total = subtotal + tax

        const sale: Sale = {
          id: `sale-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          items,
          subtotal,
          tax,
          total,
          paymentMethod,
          completedAt: new Date().toISOString(),
          receiptNumber: generateReceiptNumber(),
        }

        set((state) => ({ sales: [sale, ...state.sales] }))
        return sale
      },

      getSale: (id) => get().sales.find((s) => s.id === id),
    }),
    {
      name: 'pos-sales',
    }
  )
)
