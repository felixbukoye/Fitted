import { useState } from 'react'
import { Check, ChevronLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { naira, productById, shippingFee } from '../data/catalog'
import { useStore } from '../store'
import { useNav } from '../nav'
import { BudgetBar } from '../components/BudgetBar'

const steps = ['Bag', 'Delivery', 'Payment']

function Progress({ current }: { current: number }) {
  return (
    <div className="progress-steps" aria-label={`Step ${current + 1} of 3, ${steps[current]}`}>
      {steps.map((s, i) => (
        <div key={s} className={`progress-steps__item${i === current ? ' is-active' : i < current ? ' is-done' : ''}`}>
          <div className="progress-steps__track">
            <div
              className="progress-steps__fill"
              style={{ width: i <= current ? '100%' : '0%' }}
            />
          </div>
          <span className="progress-steps__label">{s}</span>
        </div>
      ))}
    </div>
  )
}

const deliveryOptions = [
  { id: 'standard', label: 'Standard', eta: '2 to 3 days', fee: shippingFee },
  { id: 'express', label: 'Express', eta: 'Next day', fee: 5000 },
]

const paymentOptions = [
  { id: 'card', label: 'Card', note: 'Visa ending 4412' },
  { id: 'transfer', label: 'Bank transfer', note: 'Pay to Fitted account' },
  { id: 'delivery', label: 'Pay on delivery', note: 'Cash to rider' },
]

export function Checkout() {
  const { cart, subtotal, setQty, removeFromCart, budget, clearCart } = useStore()
  const { pop, goTab, push } = useNav()
  const [step, setStep] = useState(0)
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('card')

  const fee = deliveryOptions.find((d) => d.id === delivery)!.fee
  const total = subtotal + (step > 0 ? fee : 0)

  if (cart.length === 0 && step === 0) {
    return (
      <div className="screen" style={{ background: 'var(--surface)' }}>
        <header className="page-header">
          <div className="page-header__side">
            <button className="icon-btn icon-btn--white" aria-label="Back" onClick={pop}>
              <ChevronLeft size={22} strokeWidth={1.75} />
            </button>
          </div>
          <span className="page-header__title">Bag</span>
          <div className="page-header__side page-header__side--end" />
        </header>
        <div className="scroll" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="empty">
            <span className="empty__icon">
              <ShoppingBag size={24} strokeWidth={1.75} />
            </span>
            <p className="empty__text">Your bag is empty</p>
            <button className="btn btn--primary" onClick={() => goTab('shop')}>
              Shop pieces
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="screen" style={{ background: 'var(--surface)' }}>
      <header className="page-header">
        <div className="page-header__side">
          <button
            className="icon-btn icon-btn--white"
            aria-label="Back"
            onClick={() => (step === 0 ? pop() : setStep(step - 1))}
          >
            <ChevronLeft size={22} strokeWidth={1.75} />
          </button>
        </div>
        <span className="page-header__title">Checkout</span>
        <div className="page-header__side page-header__side--end" />
      </header>

      <Progress current={step} />

      <div className="scroll" style={{ paddingBottom: 120 }}>
        {step === 0 && (
          <>
            <div style={{ marginBottom: 16 }}>
              <BudgetBar spent={subtotal} budget={budget} label="Outfit budget" />
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cart.map((line) => {
                const p = productById(line.productId)
                return (
                  <li
                    key={line.key}
                    style={{
                      display: 'flex',
                      gap: 12,
                      background: 'var(--card)',
                      borderRadius: 20,
                      padding: 12,
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      style={{ width: 64, height: 80, objectFit: 'cover', borderRadius: 16, background: 'var(--tile)' }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p className="t-small-m" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {p.name}
                      </p>
                      <p className="t-caption muted" style={{ marginTop: 2 }}>
                        {line.color}, {line.size}
                      </p>
                      <p className="t-price-sm" style={{ marginTop: 4 }}>
                        {naira(p.price)}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                        <div className="stepper">
                          <button
                            aria-label={`Decrease ${p.name}`}
                            onClick={() => setQty(line.key, line.qty - 1)}
                          >
                            <Minus size={14} strokeWidth={2} />
                          </button>
                          <span className="stepper__count">{line.qty}</span>
                          <button
                            aria-label={`Increase ${p.name}`}
                            onClick={() => setQty(line.key, line.qty + 1)}
                          >
                            <Plus size={14} strokeWidth={2} />
                          </button>
                        </div>
                        <button
                          className="icon-btn"
                          aria-label={`Remove ${p.name}`}
                          onClick={() => removeFromCart(line.key)}
                          style={{ width: 32, height: 32, color: 'var(--ink-500)' }}
                        >
                          <Trash2 size={16} strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p className="t-h3">How should it arrive?</p>
            {deliveryOptions.map((d) => (
              <button
                key={d.id}
                onClick={() => setDelivery(d.id)}
                aria-pressed={delivery === d.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'var(--card)',
                  borderRadius: 20,
                  padding: 16,
                  textAlign: 'left',
                  boxShadow: delivery === d.id ? '0 0 0 2px var(--brand-500)' : 'var(--shadow-s1)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '999px',
                    border: '2px solid ' + (delivery === d.id ? 'var(--brand-500)' : 'var(--line)'),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                  }}
                >
                  {delivery === d.id && <span style={{ width: 10, height: 10, borderRadius: '999px', background: 'var(--brand-500)' }} />}
                </span>
                <span style={{ flex: 1 }}>
                  <span className="t-small-m" style={{ display: 'block' }}>
                    {d.label}
                  </span>
                  <span className="t-caption muted">{d.eta}</span>
                </span>
                <span className="t-small-m num">{naira(d.fee)}</span>
              </button>
            ))}
            <div className="field" style={{ marginTop: 8 }}>
              <label className="field__label" htmlFor="addr">
                Delivery address
              </label>
              <input className="field__input" id="addr" defaultValue="14b Admiralty Way, Lekki Phase 1" />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="phone">
                Phone number
              </label>
              <input className="field__input" id="phone" inputMode="tel" defaultValue="+234 803 000 0000" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p className="t-h3">Pay your way</p>
            {paymentOptions.map((p) => (
              <button
                key={p.id}
                onClick={() => setPayment(p.id)}
                aria-pressed={payment === p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: 'var(--card)',
                  borderRadius: 20,
                  padding: 16,
                  textAlign: 'left',
                  boxShadow: payment === p.id ? '0 0 0 2px var(--brand-500)' : 'var(--shadow-s1)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '999px',
                    border: '2px solid ' + (payment === p.id ? 'var(--brand-500)' : 'var(--line)'),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                  }}
                >
                  {payment === p.id && <span style={{ width: 10, height: 10, borderRadius: '999px', background: 'var(--brand-500)' }} />}
                </span>
                <span style={{ flex: 1 }}>
                  <span className="t-small-m" style={{ display: 'block' }}>
                    {p.label}
                  </span>
                  <span className="t-caption muted">{p.note}</span>
                </span>
              </button>
            ))}
            <ul style={{ background: 'var(--card)', borderRadius: 20, padding: 16, marginTop: 8 }}>
              <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8 }}>
                <span className="t-small muted">Subtotal</span>
                <span className="t-small-m num">{naira(subtotal)}</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8 }}>
                <span className="t-small muted">Delivery</span>
                <span className="t-small-m num">{naira(fee)}</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--line)', paddingTop: 8 }}>
                <span className="t-small-m">Total</span>
                <span className="t-price-sm">{naira(total)}</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="sticky-bar">
        <div className="sticky-bar__total">
          <span className="sticky-bar__label">{step === 2 ? 'Total to pay' : 'Total'}</span>
          <span className="t-price">{naira(total)}</span>
        </div>
        <button
          className="btn btn--primary btn--cta btn--glow"
          style={{ flex: 1 }}
          onClick={() => {
            if (step < 2) {
              setStep(step + 1)
            } else {
              const orderId = 'FT-' + Math.floor(100000 + Math.random() * 900000)
              clearCart()
              push({ name: 'confirm', orderId })
            }
          }}
        >
          {step === 0 ? 'Checkout' : step === 1 ? 'Continue' : 'Place order'}
        </button>
      </div>
    </div>
  )
}

export function Confirm({ orderId }: { orderId: string }) {
  const { goTab, popTo, push } = useNav()

  return (
    <div className="screen" style={{ background: 'var(--surface)' }}>
      <div className="scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <span
          aria-hidden="true"
          style={{
            width: 72,
            height: 72,
            borderRadius: '999px',
            background: 'var(--success-bg)',
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}
        >
          <Check size={32} strokeWidth={2} />
        </span>
        <h1 className="t-title">Order placed</h1>
        <p className="t-small muted" style={{ marginTop: 8, maxWidth: 260 }}>
          Order {orderId} arrives in 2 to 3 days. We will text you when the rider moves.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 32, width: '100%', maxWidth: 280 }}>
          <button
            className="btn btn--primary btn--cta btn--glow btn--block"
            onClick={() => {
              popTo(0)
              push({ name: 'orders' })
            }}
          >
            Track order
          </button>
          <button className="btn btn--ghost btn--block" onClick={() => goTab('home')}>
            Keep shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export function Orders() {
  const { pop } = useNav()
  const timeline = [
    { title: 'Order placed', meta: 'Today, 9:41', state: 'done' },
    { title: 'Packed', meta: 'Today, 12:15', state: 'current' },
    { title: 'On the way', meta: 'Expected tomorrow', state: 'future' },
    { title: 'Delivered', meta: 'Lekki Phase 1', state: 'future' },
  ]

  return (
    <div className="screen" style={{ background: 'var(--surface)' }}>
      <header className="page-header">
        <div className="page-header__side">
          <button className="icon-btn icon-btn--white" aria-label="Back" onClick={pop}>
            <ChevronLeft size={22} strokeWidth={1.75} />
          </button>
        </div>
        <span className="page-header__title">Orders</span>
        <div className="page-header__side page-header__side--end" />
      </header>

      <div className="scroll">
        <div style={{ background: 'var(--card)', borderRadius: 20, padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <p className="t-small-m">Order FT-20841</p>
              <p className="t-caption muted">3 items</p>
            </div>
            <span
              className="badge-pill"
              style={{ background: 'var(--success-bg)', color: '#157A3F' }}
            >
              In transit
            </span>
          </div>
          <div className="timeline">
            {timeline.map((t) => (
              <div key={t.title} className={`timeline__step is-${t.state}`}>
                <span className="timeline__dot" aria-hidden="true" />
                <p className="timeline__title">{t.title}</p>
                <p className="timeline__meta">{t.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
