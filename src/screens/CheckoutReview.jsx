import { useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import CheckoutSteps from '../components/CheckoutSteps'
import { useStore } from '../store/StoreContext'
import {
  ORDER_ID,
  cartSubtotal,
  deliveryFee,
  discountAmount,
  formatAddress,
  getDelivery,
  isFailedCard,
  orderTotal,
  paymentLabel,
} from '../lib/checkout'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

export default function CheckoutReview() {
  const navigate = useNavigate()
  const { cart, promo, addresses, checkoutChoices, placeOrder } = useStore()

  const address =
    addresses.find((a) => a.id === checkoutChoices.addressId) || addresses[0] || null
  const deliveryId = checkoutChoices.deliveryId || 'standard'
  const delivery = getDelivery(deliveryId)
  const paymentId = checkoutChoices.paymentId
  const subtotal = cartSubtotal(cart)
  const discount = discountAmount(promo)
  const fee = deliveryFee(deliveryId)
  const total = orderTotal({ subtotal, fee, discount })

  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  function handlePlaceOrder() {
    if (status === 'processing') return
    setStatus('processing')
    setError('')

    window.setTimeout(() => {
      const failed =
        paymentId === 'card' && isFailedCard(checkoutChoices.cardNumber)

      if (failed) {
        setStatus('failed')
        setError('Payment failed. Try another method.')
        return
      }

      const today = new Date().toISOString().slice(0, 10)
      const order = {
        id: ORDER_ID,
        status: 'confirmed',
        placedOn: today,
        address: formatAddress(address),
        deliveryId,
        paymentId,
        items: cart.map((item) => ({
          productId: item.productId,
          name: item.name,
          size: item.size,
          colour: item.colour,
          qty: item.qty,
          price: item.price,
          image: item.image,
        })),
        total,
        subtotal,
        fee,
        discount,
      }
      placeOrder(order)
      navigate('/checkout/done', { replace: true, state: { orderId: order.id } })
    }, 1500)
  }

  return (
    <div className="flex min-h-full flex-col">
      <CheckoutSteps current="review" />

      <div className="flex-1 px-5 pb-4">
        <section aria-label="Items" className="mt-2 rounded-20 bg-white p-4 shadow-s1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-small font-semibold text-ink-900">Items</h2>
            <button
              type="button"
              onClick={() => navigate('/cart')}
              className="text-small font-semibold text-brand-600"
            >
              Change
            </button>
          </div>
          <ul className="mt-3 flex flex-col gap-3">
            {cart.map((item, index) => (
              <li
                key={`${item.productId}-${index}`}
                className="flex items-center gap-3"
              >
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-12 bg-tile">
                  <img
                    src={item.image}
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
            {cart.length === 0 && (
              <li className="text-small text-ink-500">No items in cart.</li>
            )}
          </ul>
        </section>

        <section aria-label="Delivery" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-small font-semibold text-ink-900">Delivery</h2>
            <button
              type="button"
              onClick={() => navigate('/checkout/delivery')}
              className="text-small font-semibold text-brand-600"
            >
              Change
            </button>
          </div>
          <p className="mt-3 text-small text-ink-700">{formatAddress(address)}</p>
          <p className="mt-1 text-caption text-ink-500">
            {delivery.label}, {delivery.eta}
          </p>
        </section>

        <section aria-label="Payment" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-small font-semibold text-ink-900">Payment</h2>
            <button
              type="button"
              onClick={() => navigate('/checkout/payment')}
              className="text-small font-semibold text-brand-600"
            >
              Change
            </button>
          </div>
          <p className="mt-3 text-small text-ink-700">{paymentLabel(paymentId)}</p>
        </section>

        <section aria-label="Breakdown" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <dl className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between">
              <dt className="text-small text-ink-700">Items</dt>
              <dd className="text-small font-semibold tabular-nums">
                {formatMoney(subtotal)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-small text-ink-700">Delivery</dt>
              <dd className="text-small font-semibold tabular-nums">
                {formatMoney(fee)}
              </dd>
            </div>
            {discount > 0 && (
              <div className="flex items-baseline justify-between">
                <dt className="text-small text-ink-700">Discount</dt>
                <dd className="text-small font-semibold tabular-nums text-success">
                  -{formatMoney(discount)}
                </dd>
              </div>
            )}
            <div className="flex items-baseline justify-between border-t border-line pt-2.5">
              <dt className="text-small font-semibold text-ink-900">Total</dt>
              <dd className="price-sm text-ink-900">{formatMoney(total)}</dd>
            </div>
          </dl>
        </section>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-16 bg-error-bg px-4 py-3"
          >
            <AlertCircle
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-error"
            />
            <p className="text-small text-error">{error}</p>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-5 pb-4 pt-3 backdrop-blur">
        <Button
          size="cta"
          glow
          className="w-full"
          disabled={status === 'processing' || cart.length === 0}
          onClick={handlePlaceOrder}
        >
          {status === 'processing' ? (
            <>
              <span
                aria-hidden="true"
                className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Processing
            </>
          ) : status === 'failed' ? (
            'Try again'
          ) : (
            <>Place order · {formatMoney(total)}</>
          )}
        </Button>
      </div>
    </div>
  )
}
