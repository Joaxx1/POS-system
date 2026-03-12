import { useNavigate } from 'react-router-dom'
import { useArtworkStore } from '../store/artworkStore'
import { ArtworkForm } from '../components/artwork/ArtworkForm'
import { PageHeader } from '../components/layout/PageHeader'
import type { Artwork } from '../types'

type ArtworkFormData = Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>

export function AddArtworkPage() {
  const addArtwork = useArtworkStore((s) => s.addArtwork)
  const navigate = useNavigate()

  const handleSubmit = (data: ArtworkFormData) => {
    addArtwork(data)
    navigate('/inventory')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Add Artwork" description="Add a new piece to the gallery inventory." />
      <div className="bg-white rounded-xl border border-stone-200 p-6">
        <ArtworkForm
          onSubmit={handleSubmit}
          onCancel={() => navigate('/inventory')}
          submitLabel="Add Artwork"
        />
      </div>
    </div>
  )
}
