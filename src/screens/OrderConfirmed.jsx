import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useStore } from '../store/StoreContext'
import {
  ORDER_ID,
  cartSubtotal,
  deliveryEtaLine,
  deliveryFee,
  discountAmount,
  formatAddress,
  getDelivery,
  orderTotal,
} from '../lib/checkout'
import { formatMoney } from '../lib/format'

export default function OrderConfirmed() {
  const navigate = useNavigate()
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const {
    cart,
    orders,
    promo,
    addresses,
    checkoutChoices,
    lastOrderId,
    placeOrder,
  } = useStore()

  const placedRef = useRef(false)
  const [order, setOrder] = useState(() => {
    const fromState = location.state?.orderId
    return (
      orders.find((o) => o.id === fromState) ||
      orders.find((o) => o.id === lastOrderId) ||
      null
    )
  })

  useEffect(() => {
    if (placedRef.current) return
    if (order) {
      placedRef.current = true
      return
    }
    if (!cart.length) return
    placedRef.current = true

    const address =
      addresses.find((a) => a.id === checkoutChoices.addressId) || addresses[0] || null
    const deliveryId = checkoutChoices.deliveryId || 'standard'
    const subtotal = cartSubtotal(cart)
    const discount = discountAmount(promo)
    const fee = deliveryFee(deliveryId)
    const total = orderTotal({ subtotal, fee, discount })
    const today = new Date().toISOString().slice(0, 10)

    const next = {
      id: ORDER_ID,
      status: 'confirmed',
      placedOn: today,
      address: formatAddress(address),
      deliveryId,
      paymentId: checkoutChoices.paymentId,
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
    placeOrder(next)
    setOrder(next)
  }, [order, cart, addresses, checkoutChoices, promo, placeOrder])

  if (!order) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-surface px-5 text-center">
        <p className="text-body text-ink-700">No recent order to show.</p>
        <Button onClick={() => navigate('/')}>Continue shopping</Button>
      </div>
    )
  }

  const eta = deliveryEtaLine(order.deliveryId || 'standard')
  const total = order.total ?? orderTotal({
    subtotal: order.subtotal,
    fee: order.fee,
    discount: order.discount,
  })

  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-surface px-5 py-10 text-center">
      <motion.span
        initial={{ scale: reduceMotion ? 1 : 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 320,
          damping: 20,
          delay: reduceMotion ? 0 : 0.1,
        }}
        aria-hidden="true"
        className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100"
      >
        <Check size={36} strokeWidth={2.25} className="text-brand-600" />
      </motion.span>

      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0.15 : 0.28, delay: reduceMotion ? 0 : 0.2 }}
      >
        <h1 className="mt-5 font-serif text-title text-ink-900">Order placed</h1>
        <p className="mt-2 text-body text-ink-700">Order {order.id}</p>
        <p className="mt-1 text-small text-ink-500">{eta}</p>

        <div className="mt-6 w-full rounded-24 bg-white p-4 text-left shadow-s1">
          <ul className="flex flex-wrap gap-2">
            {(order.items || []).map((item, index) => (
              <li
                key={`${item.productId}-${index}`}
                className="h-14 w-14 overflow-hidden rounded-12 bg-tile"
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
            <span className="text-small font-semibold text-ink-900">Total</span>
            <span className="price-sm text-ink-900">{formatMoney(total)}</span>
          </div>
        </div>

        <Button
          size="cta"
          glow
          className="mt-6 w-full"
          onClick={() => navigate(`/orders/${order.id}`)}
        >
          View order
        </Button>
        <Button
          variant="ghost"
          className="mt-2 w-full"
          onClick={() => navigate('/')}
        >
          Continue shopping
        </Button>
      </motion.div>
    </div>
  )
}
