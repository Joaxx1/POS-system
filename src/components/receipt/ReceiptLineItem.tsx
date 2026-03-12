import { formatCurrency } from '../../lib/formatters'
import type { LineItem } from '../../types'

interface ReceiptLineItemProps {
  item: LineItem
}

export function ReceiptLineItem({ item }: ReceiptLineItemProps) {
  return (
    <div className="flex justify-between py-2 border-b border-stone-100 last:border-0">
      <div className="flex-1">
        <p className="text-sm font-medium text-stone-900">{item.title}</p>
        <p className="text-xs text-stone-500">{item.artistName}</p>
        <p className="text-xs text-stone-500">
          {formatCurrency(item.priceAtSale)} × {item.quantity}
        </p>
      </div>
      <p className="text-sm font-semibold text-stone-900 ml-4">
        {formatCurrency(item.priceAtSale * item.quantity)}
      </p>
    </div>
  )
}
