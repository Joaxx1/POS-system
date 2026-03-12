import { formatCurrency, formatDate, TAX_RATE } from '../../lib/formatters'
import { ReceiptLineItem } from './ReceiptLineItem'
import type { Sale } from '../../types'

interface ReceiptProps {
  sale: Sale
}

export function Receipt({ sale }: ReceiptProps) {
  return (
    <div className="receipt-print-area bg-white border border-stone-200 rounded-xl p-8 max-w-md mx-auto shadow-sm">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="font-serif text-2xl text-stone-900">Gallery POS</h1>
        <p className="text-stone-500 text-sm mt-1">Fine Art Gallery</p>
        <div className="border-t border-stone-200 mt-4 pt-4">
          <p className="text-xs text-stone-500">Receipt</p>
          <p className="text-lg font-mono font-semibold text-stone-900 mt-0.5">{sale.receiptNumber}</p>
          <p className="text-xs text-stone-500 mt-1">{formatDate(sale.completedAt)}</p>
        </div>
      </div>

      {/* Items */}
      <div className="mb-6">
        {sale.items.map((item) => (
          <ReceiptLineItem key={item.artworkId} item={item} />
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-stone-200 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-stone-600">
          <span>Subtotal</span>
          <span>{formatCurrency(sale.subtotal)}</span>
        </div>
        <div className="flex justify-between text-stone-600">
          <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
          <span>{formatCurrency(sale.tax)}</span>
        </div>
        <div className="flex justify-between font-bold text-stone-900 text-base border-t border-stone-200 pt-2">
          <span>Total</span>
          <span>{formatCurrency(sale.total)}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="mt-4 pt-4 border-t border-stone-200">
        <div className="flex justify-between text-sm">
          <span className="text-stone-600">Payment Method</span>
          <span className="font-medium text-stone-900 capitalize">{sale.paymentMethod}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-6 pt-4 border-t border-stone-100">
        <p className="text-xs text-stone-400">Thank you for your purchase.</p>
        <p className="text-xs text-stone-400 mt-1">All sales are final.</p>
      </div>
    </div>
  )
}
