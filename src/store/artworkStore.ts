import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Artwork } from '../types'
import { seedArtworks } from '../lib/seedData'

interface ArtworkStore {
  artworks: Artwork[]
  addArtwork: (artwork: Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateArtwork: (id: string, updates: Partial<Omit<Artwork, 'id' | 'createdAt'>>) => void
  deleteArtwork: (id: string) => void
  decrementStock: (id: string, quantity: number) => void
  getArtwork: (id: string) => Artwork | undefined
}

export const useArtworkStore = create<ArtworkStore>()(
  persist(
    (set, get) => ({
      artworks: seedArtworks,

      addArtwork: (data) => {
        const now = new Date().toISOString()
        const artwork: Artwork = {
          ...data,
          id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          createdAt: now,
          updatedAt: now,
        }
        set((state) => ({ artworks: [...state.artworks, artwork] }))
      },

      updateArtwork: (id, updates) => {
        set((state) => ({
          artworks: state.artworks.map((a) =>
            a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
          ),
        }))
      },

      deleteArtwork: (id) => {
        set((state) => ({ artworks: state.artworks.filter((a) => a.id !== id) }))
      },

      decrementStock: (id, quantity) => {
        set((state) => ({
          artworks: state.artworks.map((a) =>
            a.id === id ? { ...a, stock: Math.max(0, a.stock - quantity), updatedAt: new Date().toISOString() } : a
          ),
        }))
      },

      getArtwork: (id) => get().artworks.find((a) => a.id === id),
    }),
    {
      name: 'pos-artworks',
    }
  )
)
