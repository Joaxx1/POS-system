import { useState } from 'react'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'
import { mediumLabels, categoryLabels } from './ArtworkBadge'
import type { Artwork, Medium, Category } from '../../types'

type ArtworkFormData = Omit<Artwork, 'id' | 'createdAt' | 'updatedAt'>

interface ArtworkFormProps {
  initialData?: Partial<ArtworkFormData>
  onSubmit: (data: ArtworkFormData) => void
  onCancel?: () => void
  submitLabel?: string
  isLoading?: boolean
}

const mediumOptions = Object.entries(mediumLabels).map(([value, label]) => ({ value, label }))
const categoryOptions = Object.entries(categoryLabels).map(([value, label]) => ({ value, label }))

interface FormState {
  title: string
  artistName: string
  priceInput: string // dollars string, converted to cents on submit
  medium: Medium
  category: Category
  dimensionW: string
  dimensionH: string
  dimensionDepth: string
  stock: string
  description: string
  imageUrl: string
}

interface FormErrors {
  title?: string
  artistName?: string
  price?: string
  medium?: string
  category?: string
  dimensionW?: string
  dimensionH?: string
  stock?: string
}

function initFormState(data?: Partial<ArtworkFormData>): FormState {
  return {
    title: data?.title ?? '',
    artistName: data?.artistName ?? '',
    priceInput: data?.price != null ? (data.price / 100).toFixed(2) : '',
    medium: data?.medium ?? 'oil',
    category: data?.category ?? 'painting',
    dimensionW: data?.dimensions?.w != null ? String(data.dimensions.w) : '',
    dimensionH: data?.dimensions?.h != null ? String(data.dimensions.h) : '',
    dimensionDepth: data?.dimensions?.depth != null ? String(data.dimensions.depth) : '',
    stock: data?.stock != null ? String(data.stock) : '',
    description: data?.description ?? '',
    imageUrl: data?.imageUrl ?? '',
  }
}

export function ArtworkForm({ initialData, onSubmit, onCancel, submitLabel = 'Save', isLoading }: ArtworkFormProps) {
  const [form, setForm] = useState<FormState>(() => initFormState(initialData))
  const [errors, setErrors] = useState<FormErrors>({})

  const set = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    // clear error on change
    const errorKey = field === 'priceInput' ? 'price' : field as keyof FormErrors
    if (errors[errorKey]) setErrors((prev) => ({ ...prev, [errorKey]: undefined }))
  }

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!form.title.trim()) newErrors.title = 'Title is required'
    if (!form.artistName.trim()) newErrors.artistName = 'Artist name is required'

    const priceDollars = parseFloat(form.priceInput)
    if (!form.priceInput || isNaN(priceDollars) || priceDollars <= 0) {
      newErrors.price = 'Enter a valid price (e.g. 1850.00)'
    }

    const w = parseFloat(form.dimensionW)
    const h = parseFloat(form.dimensionH)
    if (!form.dimensionW || isNaN(w) || w <= 0) newErrors.dimensionW = 'Required'
    if (!form.dimensionH || isNaN(h) || h <= 0) newErrors.dimensionH = 'Required'

    const stock = parseInt(form.stock, 10)
    if (!form.stock || isNaN(stock) || stock < 0) newErrors.stock = 'Enter a valid stock quantity'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const priceCents = Math.round(parseFloat(form.priceInput) * 100)
    const depth = form.dimensionDepth ? parseFloat(form.dimensionDepth) : undefined

    const data: ArtworkFormData = {
      title: form.title.trim(),
      artistName: form.artistName.trim(),
      price: priceCents,
      medium: form.medium,
      category: form.category,
      dimensions: {
        w: parseFloat(form.dimensionW),
        h: parseFloat(form.dimensionH),
        ...(depth ? { depth } : {}),
      },
      stock: parseInt(form.stock, 10),
      description: form.description.trim() || undefined,
      imageUrl: form.imageUrl.trim() || undefined,
    }

    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Input
            label="Title"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            error={errors.title}
            placeholder="e.g. Golden Hour at the Marina"
          />
        </div>

        <Input
          label="Artist Name"
          value={form.artistName}
          onChange={(e) => set('artistName', e.target.value)}
          error={errors.artistName}
          placeholder="e.g. Elena Vasquez"
        />

        <Input
          label="Price (USD)"
          value={form.priceInput}
          onChange={(e) => set('priceInput', e.target.value)}
          error={errors.price}
          placeholder="e.g. 1850.00"
          type="number"
          min="0.01"
          step="0.01"
        />

        <Select
          label="Medium"
          value={form.medium}
          onChange={(e) => set('medium', e.target.value)}
          options={mediumOptions}
        />

        <Select
          label="Category"
          value={form.category}
          onChange={(e) => set('category', e.target.value)}
          options={categoryOptions}
        />
      </div>

      {/* Dimensions */}
      <div>
        <p className="text-sm font-medium text-stone-700 mb-2">Dimensions (inches)</p>
        <div className="grid grid-cols-3 gap-3">
          <Input
            label="Width"
            value={form.dimensionW}
            onChange={(e) => set('dimensionW', e.target.value)}
            error={errors.dimensionW}
            placeholder="e.g. 24"
            type="number"
            min="0"
            step="0.5"
          />
          <Input
            label="Height"
            value={form.dimensionH}
            onChange={(e) => set('dimensionH', e.target.value)}
            error={errors.dimensionH}
            placeholder="e.g. 36"
            type="number"
            min="0"
            step="0.5"
          />
          <Input
            label="Depth (opt.)"
            value={form.dimensionDepth}
            onChange={(e) => set('dimensionDepth', e.target.value)}
            placeholder="e.g. 2"
            type="number"
            min="0"
            step="0.5"
          />
        </div>
      </div>

      <Input
        label="Stock Quantity"
        value={form.stock}
        onChange={(e) => set('stock', e.target.value)}
        error={errors.stock}
        placeholder="e.g. 1"
        type="number"
        min="0"
        step="1"
      />

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-stone-700">Description (optional)</label>
        <textarea
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          placeholder="Brief description of the artwork..."
          rows={3}
          className="rounded-md border border-stone-300 px-3 py-2 text-sm text-stone-900 placeholder-stone-400 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors resize-none"
        />
      </div>

      <Input
        label="Image URL (optional)"
        value={form.imageUrl}
        onChange={(e) => set('imageUrl', e.target.value)}
        placeholder="https://..."
        type="url"
      />

      <div className="flex gap-3 justify-end pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} disabled={isLoading}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
