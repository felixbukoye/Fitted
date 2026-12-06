import { useEffect, useState } from 'react'
import { HelpCircle, Phone } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import OrderTimeline from '../components/ui/OrderTimeline'
import PageHeader from '../components/PageHeader'
import CartButton from '../components/CartButton'
import Toast from '../components/ui/Toast'
import { useStore } from '../store/StoreContext'
import {
  STATUS_BADGES,
  courierFor,
  deliveryLine,
  itemImage,
  nextStatus,
  orderEtaLine,
  statusLabel,
  timelineSteps,
} from '../lib/orders'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

export default function OrderTracking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { orders, updateOrderStatus } = useStore()
  const order = orders.find((o) => o.id === id)

  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  if (!order) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-white px-5 text-center">
        <p className="text-body text-ink-700">Order not found.</p>
        <Button onClick={() => navigate('/orders')}>Back to orders</Button>
      </div>
    )
  }

  const courier = courierFor(order)
  const delivered = order.status === 'delivered'
  const steps = timelineSteps(order)

  function handleAdvance() {
    if (delivered) return
    updateOrderStatus(order.id, nextStatus(order.status))
  }

  return (
    <div className="flex h-full flex-col bg-surface">
      <PageHeader title={`Order ${order.id}`} right={<CartButton />} />

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-2">
        <section aria-label="Status" className="rounded-20 bg-white p-4 shadow-s1">
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                'inline-flex items-center rounded-pill px-2.5 py-1 text-caption font-semibold',
                STATUS_BADGES[order.status] || 'bg-surface text-ink-700',
              )}
            >
              {statusLabel(order.status)}
            </span>
            <span className="text-caption tabular-nums text-ink-500">{order.id}</span>
          </div>
          <p className="mt-3 text-small text-ink-700">{orderEtaLine(order)}</p>
        </section>

        <section aria-label="Progress" className="mt-4 rounded-20 bg-white p-4 shadow-s1">
          <OrderTimeline steps={steps} />
          {!delivered && (
            <button
              type="button"
              onClick={handleAdvance}
              className="mt-2 min-h-11 rounded-12 px-2 py-2 text-left text-small font-semibold text-brand-600"
            >
              Advance status
            </button>
          )}
        </section>

        <section aria-label="Items" className="mt-4 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Items</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {(order.items || []).map((item, index) => (
              <li key={`${item.productId}-${index}`} className="flex items-center gap-3">
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-12 bg-tile">
                  <img
                    src={itemImage(item)}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-small font-medium text-ink-900">
                    {item.name}
                  </span>
                  <span className="block text-caption text-ink-500">
                    {item.size} · Qty {item.qty}
                  </span>
                </span>
                <span className="price-sm shrink-0">
                  {formatMoney(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Delivery" className="mt-4 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Delivery</h2>
          <p className="mt-2 text-small text-ink-700">{order.address}</p>
          <p className="mt-1 text-caption text-ink-500">{deliveryLine(order)}</p>
        </section>

        <section aria-label="Courier" className="mt-4 rounded-20 bg-white p-4 shadow-s1">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-caption text-ink-500">Courier</p>
              <p className="mt-0.5 text-small font-medium text-ink-900">{courier.name}</p>
            </div>
            <button
              type="button"
              onClick={() => setToast({ message: `Calling ${courier.name}` })}
              aria-label={`Call ${courier.name}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-ink-900 transition-transform duration-200 ease-smooth active:scale-95"
            >
              <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setToast({ message: 'Support will message you shortly' })}
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 px-1 py-2 text-small font-semibold text-brand-600"
          >
            <HelpCircle size={16} strokeWidth={1.75} aria-hidden="true" />
            Need help?
          </button>
        </section>

        {delivered && (
          <div className="mt-5 flex flex-col gap-2">
            <Button
              size="cta"
              glow
              className="w-full"
              onClick={() => navigate(`/orders/${order.id}/return`)}
            >
              Request return
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => setToast({ message: 'Thanks for rating your items' })}
            >
              Rate items
            </Button>
          </div>
        )}
      </div>

      <Toast open={Boolean(toast)} message={toast?.message} />
    </div>
  )
}
