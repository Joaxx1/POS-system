import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useSalesStore } from '../store/salesStore'
import { useArtworkStore } from '../store/artworkStore'
import { CheckoutSummary } from '../components/checkout/CheckoutSummary'
import { PaymentSelector } from '../components/checkout/PaymentSelector'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/layout/PageHeader'
import type { PaymentMethod } from '../types'

export function CheckoutPage() {
  const items = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clearCart)
  const recordSale = useSalesStore((s) => s.recordSale)
  const decrementStock = useArtworkStore((s) => s.decrementStock)
  const navigate = useNavigate()

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [isProcessing, setIsProcessing] = useState(false)

  // Guard: redirect if cart empty
  useEffect(() => {
    if (items.length === 0) {
      navigate('/', { replace: true })
    }
  }, [items.length, navigate])

  if (items.length === 0) return null

  const handleConfirm = () => {
    setIsProcessing(true)

    // Decrement stock for each item
    for (const item of items) {
      decrementStock(item.artworkId, item.quantity)
    }

    // Record the sale
    const sale = recordSale(items, paymentMethod)
    clearCart()

    navigate(`/receipt/${sale.id}`, { replace: true })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Checkout" />

      <div className="space-y-6">
        <CheckoutSummary items={items} />

        <div className="bg-white rounded-xl border border-stone-200 p-6">
          <PaymentSelector value={paymentMethod} onChange={setPaymentMethod} />
        </div>

        <div className="flex gap-3">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/')}
            disabled={isProcessing}
          >
            ← Back to Catalog
          </Button>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleConfirm}
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Confirm Sale'}
          </Button>
        </div>
      </div>
    </div>
  )
}
