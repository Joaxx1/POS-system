import type { PaymentMethod } from '../../types'

interface PaymentSelectorProps {
  value: PaymentMethod
  onChange: (method: PaymentMethod) => void
}

export function PaymentSelector({ value, onChange }: PaymentSelectorProps) {
  return (
    <div>
      <p className="text-sm font-medium text-stone-700 mb-3">Payment Method</p>
      <div className="grid grid-cols-2 gap-3">
        {(['cash', 'card'] as PaymentMethod[]).map((method) => (
          <button
            key={method}
            type="button"
            onClick={() => onChange(method)}
            className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-colors ${
              value === method
                ? 'border-amber-500 bg-amber-50 text-amber-800'
                : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
            }`}
          >
            {method === 'cash' ? (
              <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            ) : (
              <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            )}
            <span className="font-medium capitalize">{method}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
