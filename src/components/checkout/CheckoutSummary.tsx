import { formatCurrency, TAX_RATE } from '../../lib/formatters'
import type { LineItem } from '../../types'

interface CheckoutSummaryProps {
  items: LineItem[]
}

export function CheckoutSummary({ items }: CheckoutSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + item.priceAtSale * item.quantity, 0)
  const tax = Math.round(subtotal * TAX_RATE)
  const total = subtotal + tax

  return (
    <div className="bg-white rounded-xl border border-stone-200 p-6">
      <h2 className="text-lg font-semibold text-stone-900 mb-4">Order Summary</h2>

      <div className="space-y-3 mb-4">
        {items.map((item) => (
          <div key={item.artworkId} className="flex justify-between text-sm">
            <div>
              <p className="font-serif text-stone-800">{item.title}</p>
              <p className="text-stone-500 text-xs">{item.artistName} × {item.quantity}</p>
            </div>
            <p className="text-stone-800 font-medium shrink-0 ml-4">
              {formatCurrency(item.priceAtSale * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-stone-100 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-stone-600">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-stone-600">
          <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="flex justify-between font-semibold text-stone-900 text-base border-t border-stone-200 pt-2">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  )
}
