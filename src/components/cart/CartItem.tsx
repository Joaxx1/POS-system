import { useCartStore } from '../../store/cartStore'
import { useArtworkStore } from '../../store/artworkStore'
import { formatCurrency } from '../../lib/formatters'
import type { LineItem } from '../../types'

interface CartItemProps {
  item: LineItem
}

export function CartItem({ item }: CartItemProps) {
  const removeItem = useCartStore((s) => s.removeItem)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const artwork = useArtworkStore((s) => s.getArtwork(item.artworkId))
  const maxQty = artwork?.stock ?? item.quantity

  return (
    <div className="flex items-start gap-3 py-4 border-b border-stone-100 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="font-serif text-sm font-medium text-stone-900 truncate">{item.title}</p>
        <p className="text-xs text-stone-500 mt-0.5">{item.artistName}</p>
        <p className="text-sm font-medium text-stone-700 mt-1">{formatCurrency(item.priceAtSale)}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center border border-stone-200 rounded-md">
          <button
            onClick={() => updateQuantity(item.artworkId, item.quantity - 1)}
            className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-50 rounded-l-md transition-colors"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-7 h-7 flex items-center justify-center text-sm text-stone-900 font-medium border-x border-stone-200">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.artworkId, item.quantity + 1)}
            disabled={item.quantity >= maxQty}
            className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-50 rounded-r-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          onClick={() => removeItem(item.artworkId)}
          className="text-stone-400 hover:text-red-600 transition-colors"
          aria-label="Remove item"
        >
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
