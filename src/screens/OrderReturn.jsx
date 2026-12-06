import { useState } from 'react'
import { Check } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import ZuriAvatar from '../components/ZuriAvatar'
import { useStore } from '../store/StoreContext'
import { itemImage, refundMethods, returnReasons } from '../lib/orders'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

function CheckBox({ checked, label, onToggle }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className="flex w-full items-center gap-3 rounded-16 border border-line bg-white p-3 text-left transition-all duration-200 ease-smooth active:scale-[0.99]"
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex h-5 w-5 shrink-0 items-center justify-center rounded-6 border-2',
          checked ? 'border-ink-900 bg-ink-900 text-white' : 'border-line bg-white',
        )}
        style={{ borderRadius: '6px' }}
      >
        {checked && <Check size={12} strokeWidth={2.5} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-small font-medium text-ink-900">
          {label}
        </span>
      </span>
    </button>
  )
}

export default function OrderReturn() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { orders } = useStore()
  const order = orders.find((o) => o.id === id)

  const [selected, setSelected] = useState([])
  const [reason, setReason] = useState('')
  const [refund, setRefund] = useState('original')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  if (!order) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-white px-5 text-center">
        <p className="text-body text-ink-700">Order not found.</p>
        <Button onClick={() => navigate('/orders')}>Back to orders</Button>
      </div>
    )
  }

  function toggleItem(productId) {
    setSelected((prev) =>
      prev.includes(productId)
        ? prev.filter((item) => item !== productId)
        : [...prev, productId],
    )
    setError('')
  }

  function handleSubmit() {
    if (selected.length === 0) {
      setError('Choose at least one item')
      return
    }
    if (!reason) {
      setError('Choose a reason')
      return
    }
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center bg-surface px-5 py-10 text-center">
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100"
        >
          <Check size={28} strokeWidth={2.25} className="text-brand-600" />
        </span>
        <h1 className="mt-5 font-serif text-title text-ink-900">
          Request sent.
        </h1>
        <p className="mt-2 max-w-[280px] text-body text-ink-700">
          We will email you within 24 hours.
        </p>
        <Button
          size="cta"
          glow
          className="mt-6 w-full max-w-[280px]"
          onClick={() => navigate('/orders')}
        >
          Back to orders
        </Button>
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 px-5 pb-4 pt-2">
        <section aria-label="Items" className="mt-1">
          <h2 className="text-small font-semibold text-ink-900">Items</h2>
          <div className="mt-2 flex flex-col gap-2">
            {(order.items || []).map((item) => {
              const key = item.productId
              return (
                <CheckBox
                  key={key}
                  checked={selected.includes(key)}
                  label={`${item.name} · ${item.size}`}
                  onToggle={() => toggleItem(key)}
                />
              )
            })}
          </div>
          <div className="mt-2 flex gap-1.5">
            {(order.items || []).slice(0, 3).map((item) => (
              <span
                key={item.productId}
                className="h-12 w-12 overflow-hidden rounded-12 bg-tile"
              >
                <img
                  src={itemImage(item)}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </span>
            ))}
          </div>
        </section>

        <section aria-label="Reason" className="mt-5">
          <h2 className="text-small font-semibold text-ink-900">Reason</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {returnReasons.map((item) => (
              <Chip
                key={item}
                selected={reason === item}
                onClick={() => setReason(item)}
              >
                {item}
              </Chip>
            ))}
          </div>

          {reason === 'Wrong size' && (
            <div className="mt-3 rounded-20 bg-brand-50 p-4">
              <div className="flex items-start gap-3">
                <ZuriAvatar size="md" />
                <div className="min-w-0 flex-1">
                  <p className="text-small text-ink-700">
                    Tell me what you wore and I will find the right size.
                  </p>
                  <Button
                    size="sm"
                    className="mt-3"
                    onClick={() => navigate('/zuri/chat')}
                  >
                    Ask Zuri
                  </Button>
                </div>
              </div>
            </div>
          )}
        </section>

        <section aria-label="Refund method" className="mt-5">
          <h2 className="text-small font-semibold text-ink-900">Refund method</h2>
          <div
            className="mt-2 flex flex-col gap-2"
            role="radiogroup"
            aria-label="Refund method"
          >
            {refundMethods.map((method) => {
              const selectedMethod = refund === method.id
              return (
                <button
                  key={method.id}
                  type="button"
                  role="radio"
                  aria-checked={selectedMethod}
                  onClick={() => setRefund(method.id)}
                  className={cn(
                    'flex items-center gap-3 rounded-20 border bg-white p-4 text-left transition-all duration-200 ease-smooth active:scale-[0.99]',
                    selectedMethod ? 'border-ink-900 shadow-s1' : 'border-line',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                      selectedMethod ? 'border-ink-900' : 'border-line',
                    )}
                  >
                    {selectedMethod && (
                      <span className="h-2.5 w-2.5 rounded-full bg-ink-900" />
                    )}
                  </span>
                  <span className="text-small font-medium text-ink-900">
                    {method.label}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {error && (
          <p role="alert" className="mt-4 text-caption text-error">
            {error}
          </p>
        )}

        <p className="mt-4 text-caption text-ink-500">
          Refund up to {formatMoney(order.total)}
        </p>
      </div>

      <div className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-5 pb-4 pt-3 backdrop-blur">
        <Button size="cta" glow className="w-full" onClick={handleSubmit}>
          Submit request
        </Button>
      </div>
    </div>
  )
}
