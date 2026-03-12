import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { LineItem, Artwork } from '../types'

interface CartStore {
  items: LineItem[]
  isOpen: boolean
  addItem: (artwork: Artwork, quantity?: number) => { success: boolean; message?: string }
  updateQuantity: (artworkId: string, quantity: number) => void
  removeItem: (artworkId: string) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  getQuantityInCart: (artworkId: string) => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (artwork, quantity = 1) => {
        const state = get()
        const existingQty = state.getQuantityInCart(artwork.id)
        const available = artwork.stock - existingQty

        if (available <= 0) {
          return { success: false, message: 'No more stock available' }
        }

        const toAdd = Math.min(quantity, available)

        const existing = state.items.find((i) => i.artworkId === artwork.id)
        if (existing) {
          set((s) => ({
            items: s.items.map((i) =>
              i.artworkId === artwork.id ? { ...i, quantity: i.quantity + toAdd } : i
            ),
          }))
        } else {
          const lineItem: LineItem = {
            artworkId: artwork.id,
            title: artwork.title,
            artistName: artwork.artistName,
            priceAtSale: artwork.price,
            quantity: toAdd,
          }
          set((s) => ({ items: [...s.items, lineItem] }))
        }

        return { success: true }
      },

      updateQuantity: (artworkId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(artworkId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.artworkId === artworkId ? { ...i, quantity } : i
          ),
        }))
      },

      removeItem: (artworkId) => {
        set((state) => ({ items: state.items.filter((i) => i.artworkId !== artworkId) }))
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      getQuantityInCart: (artworkId) => {
        const item = get().items.find((i) => i.artworkId === artworkId)
        return item?.quantity ?? 0
      },
    }),
    {
      name: 'pos-cart',
      partialize: (state) => ({ items: state.items }), // don't persist drawer open state
    }
  )
)
