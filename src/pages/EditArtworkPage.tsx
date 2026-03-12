import { useNavigate, useParams } from 'react-router-dom'
import { useArtworkStore } from '../store/artworkStore'
import { ArtworkForm } from '../components/artwork/ArtworkForm'
import { PageHeader } from '../components/layout/PageHeader'
import { Button } from '../components/ui/Button'
import type { Artwork } from '../types'

type ArtworkFormData = Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>

export function EditArtworkPage() {
  const { id } = useParams<{ id: string }>()
  const getArtwork = useArtworkStore((s) => s.getArtwork)
  const updateArtwork = useArtworkStore((s) => s.updateArtwork)
  const navigate = useNavigate()

  const artwork = id ? getArtwork(id) : undefined

  if (!artwork) {
    return (
      <div className="text-center py-20">
        <p className="text-stone-500 text-lg">Artwork not found.</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/inventory')}>
          Back to Inventory
        </Button>
      </div>
    )
  }

  const handleSubmit = (data: ArtworkFormData) => {
    updateArtwork(artwork.id, data)
    navigate('/inventory')
  }

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Edit Artwork" description={`Editing: ${artwork.title}`} />
      <div className="bg-white rounded-xl border border-stone-200 p-6">
        <ArtworkForm
          initialData={artwork}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/inventory')}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  )
}
