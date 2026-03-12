import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useArtworkStore } from '../store/artworkStore'
import { useCartStore } from '../store/cartStore'
import { formatCurrency, formatDimensions } from '../lib/formatters'
import { MediumBadge, StockBadge } from '../components/artwork/ArtworkBadge'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/layout/PageHeader'
import { SearchBar } from '../components/ui/SearchBar'

export function InventoryPage() {
  const artworks = useArtworkStore((s) => s.artworks)
  const deleteArtwork = useArtworkStore((s) => s.deleteArtwork)
  const cartItems = useCartStore((s) => s.items)
  const removeFromCart = useCartStore((s) => s.removeItem)
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)

  const filtered = artworks.filter((a) => {
    if (!search) return true
    const q = search.toLowerCase()
    return a.title.toLowerCase().includes(q) || a.artistName.toLowerCase().includes(q)
  })

  const targetArtwork = deleteTarget ? artworks.find((a) => a.id === deleteTarget) : null
  const isInCart = deleteTarget ? cartItems.some((i) => i.artworkId === deleteTarget) : false

  const confirmDelete = () => {
    if (!deleteTarget) return
    if (isInCart) removeFromCart(deleteTarget)
    deleteArtwork(deleteTarget)
    setDeleteTarget(null)
  }

  return (
    <div>
      <PageHeader
        title="Inventory"
        description={`${artworks.length} artworks`}
        actions={
          <Link to="/inventory/new">
            <Button variant="primary">+ Add Artwork</Button>
          </Link>
        }
      />

      <div className="mb-6">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search artworks..."
          className="max-w-sm"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No artworks found"
          description={search ? 'Try a different search.' : 'Add your first artwork to get started.'}
          action={
            !search && (
              <Link to="/inventory/new">
                <Button variant="primary">Add Artwork</Button>
              </Link>
            )
          }
        />
      ) : (
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Title / Artist</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Medium</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Dimensions</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Stock</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filtered.map((artwork) => (
                  <tr
                    key={artwork.id}
                    className={`transition-colors ${artwork.stock === 0 ? 'bg-stone-50' : artwork.stock <= 2 ? 'bg-amber-50' : ''}`}
                  >
                    <td className="px-4 py-3">
                      <p className="font-serif text-sm font-medium text-stone-900">{artwork.title}</p>
                      <p className="text-xs text-stone-500 mt-0.5">{artwork.artistName}</p>
                    </td>
                    <td className="px-4 py-3">
                      <MediumBadge medium={artwork.medium} />
                    </td>
                    <td className="px-4 py-3 text-sm text-stone-600">{formatDimensions(artwork.dimensions)}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-stone-900">{formatCurrency(artwork.price)}</td>
                    <td className="px-4 py-3">
                      <StockBadge stock={artwork.stock} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/inventory/${artwork.id}/edit`)}
                          className="text-amber-600 hover:text-amber-700 text-sm font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(artwork.id)}
                          className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete Artwork"
        maxWidth="sm"
      >
        <p className="text-stone-600 text-sm">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-stone-900">{targetArtwork?.title}</span>?
          {isInCart && (
            <span className="block mt-2 text-amber-700 font-medium">
              ⚠ This artwork is currently in the cart and will be removed.
            </span>
          )}
        </p>
        <div className="flex gap-3 justify-end mt-6">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  )
}
