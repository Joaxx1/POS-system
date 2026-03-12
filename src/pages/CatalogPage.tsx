import { useState } from 'react'
import { useArtworkStore } from '../store/artworkStore'
import { ArtworkCard } from '../components/artwork/ArtworkCard'
import { SearchBar } from '../components/ui/SearchBar'
import { Select } from '../components/ui/Select'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/layout/PageHeader'
import type { Medium, Category } from '../types'
import { mediumLabels, categoryLabels } from '../components/artwork/ArtworkBadge'

const mediumOptions = [
  { value: '', label: 'All Mediums' },
  ...Object.entries(mediumLabels).map(([value, label]) => ({ value, label })),
]

const categoryOptions = [
  { value: '', label: 'All Categories' },
  ...Object.entries(categoryLabels).map(([value, label]) => ({ value, label })),
]

const availabilityOptions = [
  { value: '', label: 'All Items' },
  { value: 'available', label: 'In Stock' },
  { value: 'sold_out', label: 'Sold Out' },
]

export function CatalogPage() {
  const artworks = useArtworkStore((s) => s.artworks)
  const [search, setSearch] = useState('')
  const [medium, setMedium] = useState('')
  const [category, setCategory] = useState('')
  const [availability, setAvailability] = useState('')

  const filtered = artworks.filter((a) => {
    if (search) {
      const q = search.toLowerCase()
      if (!a.title.toLowerCase().includes(q) && !a.artistName.toLowerCase().includes(q)) return false
    }
    if (medium && a.medium !== medium) return false
    if (category && a.category !== category) return false
    if (availability === 'available' && a.stock === 0) return false
    if (availability === 'sold_out' && a.stock > 0) return false
    return true
  })

  return (
    <div>
      <PageHeader
        title="Artwork Catalog"
        description={`${artworks.length} works available`}
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search by title or artist..."
          className="flex-1"
        />
        <Select
          options={mediumOptions}
          value={medium}
          onChange={(e) => setMedium(e.target.value as Medium | '')}
          className="sm:w-44"
        />
        <Select
          options={categoryOptions}
          value={category}
          onChange={(e) => setCategory(e.target.value as Category | '')}
          className="sm:w-44"
        />
        <Select
          options={availabilityOptions}
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="sm:w-36"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No artworks found"
          description="Try adjusting your search or filters."
          icon={
            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      )}
    </div>
  )
}
