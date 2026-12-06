import { useState } from 'react'
import { Package } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import UnderlineTabs from '../components/ui/UnderlineTabs'
import { useStore } from '../store/StoreContext'
import {
  STATUS_BADGES,
  isActiveOrder,
  orderDateLine,
  orderThumbs,
  statusLabel,
} from '../lib/orders'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

function StatusBadge({ status }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-pill px-2.5 py-1 text-caption font-semibold',
        STATUS_BADGES[status] || 'bg-surface text-ink-700',
      )}
    >
      {statusLabel(status)}
    </span>
  )
}

function OrderCard({ order, onOpen, onBuyAgain }) {
  const thumbs = orderThumbs(order, 3)
  const past = !isActiveOrder(order)

  return (
    <article className="rounded-20 bg-white p-4 shadow-s1">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open order ${order.id}`}
        className="w-full text-left"
      >
        <div className="flex gap-1.5">
          {thumbs.map((thumb) => (
            <span
              key={thumb.key}
              className="h-16 w-16 overflow-hidden rounded-12 bg-tile"
            >
              <img
                src={thumb.src}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-small font-semibold tabular-nums text-ink-900">
              {order.id}
            </p>
            <p className="mt-0.5 text-caption text-ink-500">{orderDateLine(order)}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>
        <p className="price-sm mt-2 text-ink-900">{formatMoney(order.total)}</p>
      </button>
      {past && (
        <Button
          variant="ghost"
          size="sm"
          className="mt-1"
          onClick={onBuyAgain}
        >
          Buy again
        </Button>
      )}
    </article>
  )
}

export default function Orders() {
  const navigate = useNavigate()
  const { orders, addToCart } = useStore()
  const [tab, setTab] = useState('active')

  const active = orders.filter(isActiveOrder)
  const past = orders.filter((order) => !isActiveOrder(order))
  const list = tab === 'active' ? active : past

  function buyAgain(order) {
    order.items.forEach((item) => {
      const product = {
        id: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        sellerId: item.sellerId,
        colours: item.colour ? [{ name: item.colour }] : [],
      }
      addToCart(product, item.size, item.colour)
    })
    navigate('/cart')
  }

  return (
    <div className="flex min-h-full flex-col">
      <div className="bg-white px-5 pt-1">
        <UnderlineTabs
          items={[
            { id: 'active', label: 'Active' },
            { id: 'past', label: 'Past' },
          ]}
          activeId={tab}
          onChange={setTab}
        />
      </div>

      <div className="flex-1 px-5 pb-6 pt-4">
        {list.length === 0 ? (
          tab === 'active' ? (
            <EmptyState
              icon={Package}
              message="No active orders."
              actionLabel="Start shopping"
              onAction={() => navigate('/shop')}
            />
          ) : (
            <EmptyState
              icon={Package}
              message="No past orders."
              actionLabel="Start shopping"
              onAction={() => navigate('/shop')}
            />
          )
        ) : (
          <ul className="flex flex-col gap-3">
            {list.map((order) => (
              <li key={order.id}>
                <OrderCard
                  order={order}
                  onOpen={() => navigate(`/orders/${order.id}`)}
                  onBuyAgain={() => buyAgain(order)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
