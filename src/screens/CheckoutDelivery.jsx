import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import BottomSheet from '../components/ui/BottomSheet'
import CheckoutSteps from '../components/CheckoutSteps'
import { useStore } from '../store/StoreContext'
import {
  cartSubtotal,
  deliveryFee,
  discountAmount,
  formatAddress,
  orderTotal,
} from '../lib/checkout'
import { deliveryOptions } from '../data/mock'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

function AddressForm({ onSubmit, submitLabel = 'Save address' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    street: '',
    area: '',
    city: '',
  })
  const [error, setError] = useState('')

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.street.trim() || !form.area.trim() || !form.city.trim()) {
      setError('Fill in all address fields')
      return
    }
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        label="Full name"
        value={form.name}
        onChange={(event) => setField('name', event.target.value)}
        autoComplete="name"
      />
      <Input
        label="Phone"
        value={form.phone}
        onChange={(event) => setField('phone', event.target.value)}
        inputMode="tel"
        autoComplete="tel"
      />
      <Input
        label="Street"
        value={form.street}
        onChange={(event) => setField('street', event.target.value)}
        autoComplete="address-line1"
      />
      <Input
        label="Area"
        value={form.area}
        onChange={(event) => setField('area', event.target.value)}
        autoComplete="address-level2"
      />
      <Input
        label="City"
        value={form.city}
        onChange={(event) => setField('city', event.target.value)}
        autoComplete="address-level1"
      />
      {error && (
        <p role="alert" className="text-caption text-error">
          {error}
        </p>
      )}
      <Button type="submit" size="cta" className="mt-1 w-full">
        {submitLabel}
      </Button>
    </form>
  )
}

export default function CheckoutDelivery() {
  const navigate = useNavigate()
  const {
    cart,
    promo,
    addresses,
    checkoutChoices,
    setCheckout,
    addAddress,
  } = useStore()

  const [changeOpen, setChangeOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)

  const address =
    addresses.find((a) => a.id === checkoutChoices.addressId) || addresses[0] || null
  const deliveryId = checkoutChoices.deliveryId || 'standard'
  const subtotal = cartSubtotal(cart)
  const discount = discountAmount(promo)
  const fee = deliveryFee(deliveryId)
  const total = orderTotal({ subtotal, fee, discount })

  function handleSelectDelivery(id) {
    setCheckout({ deliveryId: id })
  }

  function handleContinue() {
    if (!address) {
      setAddOpen(true)
      return
    }
    navigate('/checkout/payment')
  }

  return (
    <div className="flex min-h-full flex-col">
      <CheckoutSteps current="delivery" />

      <div className="flex-1 px-5 pb-4">
        {addresses.length === 0 ? (
          <section aria-label="New address" className="mt-2">
            <h2 className="text-h3 text-ink-900">Add address</h2>
            <div className="mt-3">
              <AddressForm
                submitLabel="Save address"
                onSubmit={(form) => {
                  addAddress(form)
                  setAddOpen(false)
                }}
              />
            </div>
          </section>
        ) : (
          <>
            <section aria-label="Address" className="mt-2">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-small font-semibold text-ink-900">Address</h2>
                <button
                  type="button"
                  onClick={() => setChangeOpen(true)}
                  className="text-small font-semibold text-brand-600"
                >
                  Change
                </button>
              </div>
              {address && (
                <div className="mt-2 rounded-20 bg-white p-4 shadow-s1">
                  <p className="text-small font-medium text-ink-900">{address.name}</p>
                  <p className="mt-1 text-small text-ink-700">{formatAddress(address)}</p>
                  <p className="mt-1 text-small text-ink-500">{address.phone}</p>
                </div>
              )}
            </section>

            <section aria-label="Delivery option" className="mt-5">
              <h2 className="text-small font-semibold text-ink-900">Delivery option</h2>
              <div className="mt-2 flex flex-col gap-2" role="radiogroup" aria-label="Delivery option">
                {deliveryOptions.map((option) => {
                  const selected = deliveryId === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelectDelivery(option.id)}
                      className={cn(
                        'flex items-center gap-3 rounded-20 border bg-white p-4 text-left transition-all duration-200 ease-smooth active:scale-[0.99]',
                        selected ? 'border-ink-900 shadow-s1' : 'border-line',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                          selected ? 'border-ink-900' : 'border-line',
                        )}
                      >
                        {selected && (
                          <span className="h-2.5 w-2.5 rounded-full bg-ink-900" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-small font-medium text-ink-900">
                            {option.label}
                          </span>
                          <span className="price-sm text-ink-900">
                            {formatMoney(option.fee)}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-caption text-ink-500">
                          {option.eta}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          </>
        )}

        <section aria-label="Running total" className="mt-5 rounded-20 bg-white p-4 shadow-s1">
          <dl className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <dt className="text-small text-ink-700">Subtotal</dt>
              <dd className="text-small font-semibold tabular-nums">{formatMoney(subtotal)}</dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-small text-ink-700">Delivery</dt>
              <dd className="text-small font-semibold tabular-nums">{formatMoney(fee)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex items-baseline justify-between">
                <dt className="text-small text-ink-700">Discount</dt>
                <dd className="text-small font-semibold tabular-nums text-success">
                  -{formatMoney(discount)}
                </dd>
              </div>
            )}
            <div className="flex items-baseline justify-between border-t border-line pt-2">
              <dt className="text-small font-semibold">Total</dt>
              <dd className="price-sm text-ink-900">{formatMoney(total)}</dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-5 pb-4 pt-3 backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-caption text-ink-500">Total</p>
            <p className="price-sm text-ink-900">{formatMoney(total)}</p>
          </div>
          <Button
            size="cta"
            glow
            onClick={handleContinue}
            disabled={addresses.length === 0}
            className="min-w-[140px]"
          >
            Continue
          </Button>
        </div>
      </div>

      <BottomSheet
        open={changeOpen}
        onClose={() => setChangeOpen(false)}
        title="Saved addresses"
      >
        <ul className="flex flex-col gap-2">
          {addresses.map((item) => {
            const selected = address?.id === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setCheckout({ addressId: item.id })
                    setChangeOpen(false)
                  }}
                  className={cn(
                    'w-full rounded-20 border p-4 text-left',
                    selected ? 'border-ink-900 bg-surface' : 'border-line bg-white',
                  )}
                >
                  <span className="block text-small font-medium text-ink-900">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-small text-ink-700">
                    {formatAddress(item)}
                  </span>
                  <span className="mt-0.5 block text-caption text-ink-500">
                    {item.phone}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <Button
          variant="secondary"
          size="cta"
          className="mt-3 w-full"
          onClick={() => {
            setChangeOpen(false)
            setAddOpen(true)
          }}
        >
          <Plus size={18} strokeWidth={2} aria-hidden="true" />
          Add new address
        </Button>
      </BottomSheet>

      <BottomSheet open={addOpen} onClose={() => setAddOpen(false)} title="Add address">
        <AddressForm
          submitLabel="Save address"
          onSubmit={(form) => {
            addAddress(form)
            setAddOpen(false)
          }}
        />
      </BottomSheet>
    </div>
  )
}
