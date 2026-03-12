import { useCartStore } from '../../store/cartStore'
import { formatCurrency, formatDimensions } from '../../lib/formatters'
import { MediumBadge, CategoryBadge } from './ArtworkBadge'
import { Button } from '../ui/Button'
import type { Artwork } from '../../types'

interface ArtworkCardProps {
  artwork: Artwork
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const getQuantityInCart = useCartStore((s) => s.getQuantityInCart)

  const qtyInCart = getQuantityInCart(artwork.id)
  const canAdd = artwork.stock - qtyInCart > 0

  const handleAddToCart = () => {
    const result = addItem(artwork)
    if (result.success) openCart()
  }

  return (
    <div className="bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
      {/* Image placeholder */}
      <div className="aspect-[4/3] bg-stone-100 flex items-center justify-center overflow-hidden">
        {artwork.imageUrl ? (
          <img src={artwork.imageUrl} alt={artwork.title} className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center text-stone-300">
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs mt-1">No image</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="font-serif text-base font-semibold text-stone-900 leading-tight">
            {artwork.title}
          </h3>
          <p className="text-sm text-stone-500 mt-0.5">{artwork.artistName}</p>

          <div className="flex flex-wrap gap-1.5 mt-2">
            <MediumBadge medium={artwork.medium} />
            <CategoryBadge category={artwork.category} />
          </div>

          <p className="text-xs text-stone-400 mt-2">{formatDimensions(artwork.dimensions)}</p>

          {artwork.description && (
            <p className="text-xs text-stone-500 mt-2 line-clamp-2">{artwork.description}</p>
          )}
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-stone-100">
          <div>
            <p className="text-lg font-semibold text-stone-900">{formatCurrency(artwork.price)}</p>
            {qtyInCart > 0 && (
              <p className="text-xs text-amber-600">{qtyInCart} in cart</p>
            )}
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAddToCart}
            disabled={!canAdd}
          >
            {artwork.stock === 0 ? 'Sold Out' : !canAdd ? 'Max added' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  )
}
