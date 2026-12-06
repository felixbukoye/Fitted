import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Toggle from '../components/ui/Toggle'
import CheckoutSteps from '../components/CheckoutSteps'
import { useStore } from '../store/StoreContext'
import {
  bankTransfer,
  cartSubtotal,
  deliveryFee,
  discountAmount,
  getDelivery,
  isLagosAddress,
  orderTotal,
  paymentMethods,
} from '../lib/checkout'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

export default function CheckoutPayment() {
  const navigate = useNavigate()
  const {
    cart,
    promo,
    addresses,
    checkoutChoices,
    setCheckout,
  } = useStore()

  const address =
    addresses.find((a) => a.id === checkoutChoices.addressId) || addresses[0] || null
  const deliveryId = checkoutChoices.deliveryId || 'standard'
  const lagos = isLagosAddress(address)
  const methods = paymentMethods.filter(
    (method) => method.id !== 'pay-on-delivery' || lagos,
  )
  const selectedId = checkoutChoices.paymentId || methods[0]?.id || null

  const [card, setCard] = useState({
    number: checkoutChoices.cardNumber || '',
    expiry: '',
    cvv: '',
  })
  const [saveCard, setSaveCard] = useState(checkoutChoices.saveCard || false)
  const [cardError, setCardError] = useState('')
  const [copied, setCopied] = useState(false)

  const subtotal = cartSubtotal(cart)
  const discount = discountAmount(promo)
  const fee = deliveryFee(deliveryId)
  const total = orderTotal({ subtotal, fee, discount })
  const delivery = getDelivery(deliveryId)

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(bankTransfer.accountNumber)
    } catch {
      // clipboard may be blocked in preview
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  function handleContinue() {
    if (selectedId === 'card') {
      const digits = card.number.replace(/\D/g, '')
      if (digits.length < 12 || !card.expiry.trim() || !card.cvv.trim()) {
        setCardError('Fill in card details to continue')
        return
      }
      setCardError('')
      setCheckout({ paymentId: 'card', cardNumber: card.number, saveCard })
    } else {
      setCheckout({ paymentId: selectedId })
    }
    navigate('/checkout/review')
  }

  return (
    <div className="flex min-h-full flex-col">
      <CheckoutSteps current="payment" />

      <div className="flex-1 px-5 pb-4">
        <section aria-label="Payment method" className="mt-2">
          <div className="flex flex-col gap-2" role="radiogroup" aria-label="Payment method">
            {methods.map((method) => {
              const selected = selectedId === method.id
              return (
                <div
                  key={method.id}
                  className={cn(
                    'overflow-hidden rounded-20 border bg-white transition-all duration-200 ease-smooth',
                    selected ? 'border-ink-900 shadow-s1' : 'border-line',
                  )}
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setCheckout({ paymentId: method.id })}
                    className="flex w-full items-center gap-3 p-4 text-left"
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
                      <span className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                        <span className="text-small font-medium text-ink-900">
                          {method.label}
                        </span>
                        {method.note && (
                          <span className="text-caption text-ink-500">{method.note}</span>
                        )}
                      </span>
                    </span>
                  </button>

                  {selected && method.id === 'card' && (
                    <div className="border-t border-line px-4 pb-4 pt-3">
                      <div className="flex flex-col gap-3">
                        <Input
                          label="Card number"
                          value={card.number}
                          onChange={(event) => {
                            setCard((prev) => ({ ...prev, number: event.target.value }))
                            setCardError('')
                          }}
                          inputMode="numeric"
                          placeholder="0000 0000 0000 0000"
                          autoComplete="cc-number"
                          error={cardError || undefined}
                        />
                        <div className="flex gap-3">
                          <Input
                            label="Expiry"
                            value={card.expiry}
                            onChange={(event) => {
                              setCard((prev) => ({ ...prev, expiry: event.target.value }))
                              setCardError('')
                            }}
                            placeholder="MM/YY"
                            autoComplete="cc-exp"
                            className="flex-1"
                          />
                          <Input
                            label="CVV"
                            value={card.cvv}
                            onChange={(event) => {
                              setCard((prev) => ({ ...prev, cvv: event.target.value }))
                              setCardError('')
                            }}
                            inputMode="numeric"
                            placeholder="123"
                            autoComplete="cc-csc"
                            className="flex-1"
                          />
                        </div>
                        <Toggle
                          id="save-card"
                          checked={saveCard}
                          onChange={setSaveCard}
                          label="Save this card"
                        />
                      </div>
                    </div>
                  )}

                  {selected && method.id === 'bank-transfer' && (
                    <div className="border-t border-line px-4 pb-4 pt-3">
                      <dl className="flex flex-col gap-2">
                        <div className="flex items-baseline justify-between gap-3">
                          <dt className="text-caption text-ink-500">Account name</dt>
                          <dd className="text-small font-medium text-ink-900">
                            {bankTransfer.accountName}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <dt className="text-caption text-ink-500">Account number</dt>
                          <dd className="flex items-center gap-2">
                            <span className="text-small font-medium tabular-nums text-ink-900">
                              {bankTransfer.accountNumber}
                            </span>
                            <button
                              type="button"
                              onClick={copyAccount}
                              aria-label="Copy account number"
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-ink-700"
                            >
                              {copied ? (
                                <Check size={14} strokeWidth={2} aria-hidden="true" className="text-success" />
                              ) : (
                                <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                              )}
                            </button>
                          </dd>
                        </div>
                      </dl>
                      <p className="mt-3 text-caption text-ink-500">
                        Use your order number as the reference.
                      </p>
                    </div>
                  )}

                  {selected && method.id === 'pay-on-delivery' && (
                    <div className="border-t border-line px-4 pb-4 pt-3">
                      <p className="text-small text-ink-700">
                        Pay the rider when your order arrives.
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section aria-label="Order summary" className="mt-5 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Order summary</h2>
          <dl className="mt-3 flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <dt className="text-caption text-ink-500">
                {cart.length} item{cart.length === 1 ? '' : 's'}
              </dt>
              <dd className="text-small font-semibold tabular-nums">
                {formatMoney(subtotal)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-caption text-ink-500">
                {delivery.label}, {delivery.eta}
              </dt>
              <dd className="text-small font-semibold tabular-nums">
                {formatMoney(fee)}
              </dd>
            </div>
            {discount > 0 && (
              <div className="flex items-baseline justify-between">
                <dt className="text-caption text-ink-500">Discount</dt>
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
          <Button size="cta" glow onClick={handleContinue} className="min-w-[140px]">
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
