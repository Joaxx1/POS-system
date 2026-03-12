import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSalesStore } from '../store/salesStore'
import { formatCurrency, formatDate } from '../lib/formatters'
import { Badge } from '../components/ui/Badge'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/layout/PageHeader'
import type { Sale } from '../types'

function SaleRow({ sale }: { sale: Sale }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <tr
        className="hover:bg-stone-50 cursor-pointer transition-colors"
        onClick={() => setExpanded((v) => !v)}
      >
        <td className="px-4 py-3 text-sm font-mono text-stone-700">{sale.receiptNumber}</td>
        <td className="px-4 py-3 text-sm text-stone-600">{formatDate(sale.completedAt)}</td>
        <td className="px-4 py-3 text-sm text-stone-600">
          {sale.items.reduce((s, i) => s + i.quantity, 0)} item{sale.items.length !== 1 ? 's' : ''}
        </td>
        <td className="px-4 py-3 text-sm font-semibold text-stone-900">
          {formatCurrency(sale.total)}
        </td>
        <td className="px-4 py-3">
          <Badge variant={sale.paymentMethod === 'cash' ? 'success' : 'info'}>
            {sale.paymentMethod}
          </Badge>
        </td>
        <td className="px-4 py-3">
          <Link
            to={`/receipt/${sale.id}`}
            onClick={(e) => e.stopPropagation()}
            className="text-amber-600 hover:text-amber-700 text-sm font-medium transition-colors"
          >
            View
          </Link>
        </td>
        <td className="px-4 py-3 text-stone-400 text-xs">
          {expanded ? '▲' : '▼'}
        </td>
      </tr>
      {expanded && (
        <tr className="bg-stone-50">
          <td colSpan={7} className="px-6 py-3">
            <div className="space-y-1">
              {sale.items.map((item) => (
                <div key={item.artworkId} className="flex justify-between text-xs text-stone-600">
                  <span>
                    {item.title} <span className="text-stone-400">by {item.artistName}</span>
                    {item.quantity > 1 && <span className="text-stone-400"> × {item.quantity}</span>}
                  </span>
                  <span className="font-medium">{formatCurrency(item.priceAtSale * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between text-xs text-stone-500 pt-1 border-t border-stone-200">
                <span>Subtotal: {formatCurrency(sale.subtotal)} | Tax: {formatCurrency(sale.tax)}</span>
                <span className="font-semibold text-stone-700">Total: {formatCurrency(sale.total)}</span>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

export function SalesHistoryPage() {
  const sales = useSalesStore((s) => s.sales)

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0)

  return (
    <div>
      <PageHeader
        title="Sales History"
        description={`${sales.length} sales · ${formatCurrency(totalRevenue)} total revenue`}
      />

      {sales.length === 0 ? (
        <EmptyState
          title="No sales yet"
          description="Complete a checkout to see sales here."
          icon={
            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          }
        />
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Receipt #</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Items</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Payment</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Receipt</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {sales.map((sale) => (
                  <SaleRow key={sale.id} sale={sale} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
