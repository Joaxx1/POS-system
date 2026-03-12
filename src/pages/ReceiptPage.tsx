import { useParams, useNavigate, Link } from 'react-router-dom'
import { useSalesStore } from '../store/salesStore'
import { Receipt } from '../components/receipt/Receipt'
import { Button } from '../components/ui/Button'

export function ReceiptPage() {
  const { id } = useParams<{ id: string }>()
  const getSale = useSalesStore((s) => s.getSale)
  const navigate = useNavigate()

  const sale = id ? getSale(id) : undefined

  if (!sale) {
    return (
      <div className="text-center py-20">
        <p className="text-stone-500 text-lg">Sale not found.</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/')}>
          Back to Catalog
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6 no-print">
        <h1 className="text-2xl font-serif text-stone-900">Receipt</h1>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => window.print()}>
            Print
          </Button>
          <Link to="/sales">
            <Button variant="ghost" size="sm">
              Sales History
            </Button>
          </Link>
          <Link to="/">
            <Button variant="primary" size="sm">
              New Sale
            </Button>
          </Link>
        </div>
      </div>

      <Receipt sale={sale} />
    </div>
  )
}
