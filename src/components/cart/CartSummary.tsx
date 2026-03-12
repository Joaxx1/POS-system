import { formatCurrency, TAX_RATE } from '../../lib/formatters'
import type { LineItem } from '../../types'

interface CartSummaryProps {
  items: LineItem[]
  showTax?: boolean
}

export function CartSummary({ items, showTax = false }: CartSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + item.priceAtSale * item.quantity, 0)
  const tax = Math.round(subtotal * TAX_RATE)
  const total = subtotal + tax

  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between text-stone-600">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      {showTax && (
        <div className="flex justify-between text-stone-600">
          <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
      )}
      <div className="flex justify-between font-semibold text-stone-900 border-t border-stone-200 pt-2">
        <span>Total</span>
        <span>{formatCurrency(showTax ? total : subtotal)}</span>
      </div>
    </div>
  )
}
