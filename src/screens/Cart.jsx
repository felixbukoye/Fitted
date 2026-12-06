import { useEffect, useState } from 'react'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import Input from '../components/ui/Input'
import QuantityStepper from '../components/ui/QuantityStepper'
import BottomSheet from '../components/ui/BottomSheet'
import PageHeader from '../components/PageHeader'
import { useStore } from '../store/StoreContext'
import {
  cartCount,
  cartSubtotal,
  discountAmount,
  formatAddress,
  groupCartBySeller,
} from '../lib/checkout'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

export default function Cart() {
  const navigate = useNavigate()
  const {
    cart,
    promo,
    guest,
    setCartQty,
    removeCartItem,
    moveToWishlist,
    applyPromo,
    clearPromo,
    checkoutChoices,
    addresses,
  } = useStore()

  const [code, setCode] = useState('')
  const [promoError, setPromoError] = useState('')
  const [signInOpen, setSignInOpen] = useState(false)

  const count = cartCount(cart)
  const subtotal = cartSubtotal(cart)
  const discount = discountAmount(promo)
  const total = Math.max(0, subtotal - discount)
  const groups = groupCartBySeller(cart)
  const address =
    addresses.find((a) => a.id === checkoutChoices.addressId) || addresses[0]

  useEffect(() => {
    if (!promo) setCode('')
  }, [promo])

  function handleApply(event) {
    event.preventDefault()
    const result = applyPromo(code)
    if (!result) {
      setPromoError('That code is not valid')
      return
    }
    setPromoError('')
    setCode('')
  }

  function handleCheckout() {
    if (guest) {
      setSignInOpen(true)
      return
    }
    navigate('/checkout/delivery')
  }

  if (cart.length === 0) {
    return (
      <div className="flex min-h-full flex-col">
        <PageHeader title="Cart" right={<span className="text-small text-ink-500">0 items</span>} />
        <div className="flex flex-1 flex-col justify-center px-5">
          <EmptyState
            icon={ShoppingBag}
            message="Your cart is empty."
            actionLabel="Start shopping"
            onAction={() => navigate('/shop')}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title="Cart"
        right={
          <span className="text-small tabular-nums text-ink-500">
            {count} item{count === 1 ? '' : 's'}
          </span>
        }
      />

      <div className="flex-1 px-5 pb-4">
        {groups.map((group) => (
          <section key={group.sellerId} aria-label={group.name} className="mt-3">
            <h2 className="text-small font-semibold text-ink-900">{group.name}</h2>
            <ul className="mt-2 flex flex-col gap-3">
              {group.rows.map(({ item, index }) => (
                <li
                  key={`${item.productId}-${item.size}-${item.colour}-${index}`}
                  className="rounded-20 bg-white p-3 shadow-s1"
                >
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${item.productId}`)}
                      aria-label={`View ${item.name}`}
                      className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-16 bg-tile"
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-small font-medium text-ink-900">
                            {item.name}
                          </h3>
                          <p className="text-caption text-ink-500">
                            {item.size} · {item.colour}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="price-sm">{formatMoney(item.price)}</span>
                          <button
                            type="button"
                            onClick={() => removeCartItem(index)}
                            aria-label={`Remove ${item.name}`}
                            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-500 transition-transform duration-200 ease-smooth active:scale-95"
                          >
                            <Trash2 size={18} strokeWidth={1.75} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <QuantityStepper
                          value={item.qty}
                          onChange={(qty) => setCartQty(index, qty)}
                        />
                        <button
                          type="button"
                          onClick={() => moveToWishlist(index)}
                          className="min-h-11 px-1 py-2 text-caption font-semibold text-brand-600"
                        >
                          Move to wishlist
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-label="Promo code" className="mt-5">
          <form onSubmit={handleApply} className="flex items-end gap-2">
            <Input
              label="Promo code"
              placeholder="Enter code"
              value={code}
              onChange={(event) => {
                setCode(event.target.value)
                setPromoError('')
              }}
              error={promoError || undefined}
              className="flex-1"
              autoComplete="off"
            />
            <Button type="submit" variant="secondary" className="h-[52px] shrink-0">
              Apply
            </Button>
          </form>
          {promo && (
            <div className="mt-2 flex items-center justify-between rounded-16 bg-success-bg px-3 py-2">
              <span className="text-caption font-medium text-success">
                {promo.code} applied, {formatMoney(promo.amount)} off
              </span>
              <button
                type="button"
                onClick={clearPromo}
                className="text-caption font-semibold text-ink-700"
              >
                Remove
              </button>
            </div>
          )}
        </section>

        <section aria-label="Order summary" className="mt-5 rounded-20 bg-white p-4 shadow-s1">
          <dl className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-small text-ink-700">Subtotal</dt>
              <dd className="text-small font-semibold tabular-nums text-ink-900">
                {formatMoney(subtotal)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-small text-ink-700">Delivery</dt>
              <dd className="text-small text-ink-500">Calculated at checkout</dd>
            </div>
            {discount > 0 && (
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-small text-ink-700">Discount</dt>
                <dd className="text-small font-semibold tabular-nums text-success">
                  -{formatMoney(discount)}
                </dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-3 border-t border-line pt-2.5">
              <dt className="text-small font-semibold text-ink-900">Total</dt>
              <dd className="price-sm tabular-nums text-ink-900">{formatMoney(total)}</dd>
            </div>
          </dl>
        </section>

        {address && (
          <p className="mt-3 text-caption text-ink-500">
            Delivering to {formatAddress(address)}
          </p>
        )}
      </div>

      <div className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-5 pb-4 pt-3 backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-caption text-ink-500">Total</p>
            <p className={cn('price-sm', discount > 0 && 'text-ink-900')}>
              {formatMoney(total)}
            </p>
          </div>
          <Button size="cta" glow onClick={handleCheckout} className="min-w-[140px]">
            Checkout
          </Button>
        </div>
      </div>

      <BottomSheet
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        title="Sign in to checkout"
      >
        <p className="text-small text-ink-700">
          You need an account to place this order. Your cart will stay here.
        </p>
        <Button
          size="cta"
          className="mt-4 w-full"
          onClick={() => {
            setSignInOpen(false)
            navigate('/sign-in')
          }}
        >
          Sign in
        </Button>
        <Button
          variant="ghost"
          className="mt-2 w-full"
          onClick={() => setSignInOpen(false)}
        >
          Not now
        </Button>
      </BottomSheet>
    </div>
  )
}
