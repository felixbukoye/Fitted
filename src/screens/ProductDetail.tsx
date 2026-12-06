import { useState } from 'react'
import { ChevronLeft, Heart, Minus, Plus, ShoppingBag } from 'lucide-react'
import { naira, productById } from '../data/catalog'
import { useStore } from '../store'
import { useNav } from '../nav'
import { flyToCart } from '../lib/fly'

export function ProductDetail({ productId }: { productId: string }) {
  const product = productById(productId)
  const { addToCart, wishlist, toggleWishlist, showToast, bumpCart, cartCount } = useStore()
  const { pop, push } = useNav()

  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(product.sizes.find((s) => !s.soldOut)?.label ?? '')
  const [qty, setQty] = useState(1)
  const [shot, setShot] = useState(0)
  const saved = wishlist.has(product.id)

  const shots = [product.image, product.image, product.image]
  const objectPositions = ['50% 30%', '50% 55%', '50% 80%']

  const onAdd = () => {
    addToCart(product.id, size || 'One size', color, qty)
    flyToCart(document.querySelector<HTMLImageElement>('.detail-hero > img'))
    showToast('Added to bag', { actionLabel: 'View bag', action: () => push({ name: 'checkout' }) })
  }

  return (
    <div className="screen" style={{ background: 'var(--card)' }}>
      <div className="detail-hero">
        <img
          src={shots[shot]}
          alt={product.name}
          style={{ objectPosition: objectPositions[shot] }}
        />
        <div className="detail-hero__top">
          <button className="icon-btn icon-btn--white" aria-label="Back" onClick={pop}>
            <ChevronLeft size={22} strokeWidth={1.75} />
          </button>
          <button
            className="icon-btn icon-btn--white"
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={saved}
            onClick={() => toggleWishlist(product.id)}
            style={{ color: saved ? 'var(--brand-600)' : undefined }}
          >
            <Heart size={20} strokeWidth={1.75} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="thumb-rail" role="tablist" aria-label="Product photos">
          {shots.map((s, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === shot}
              aria-label={`Photo ${i + 1}`}
              className={`thumb-rail__item${i === shot ? ' is-active' : ''}`}
              onClick={() => setShot(i)}
            >
              <img src={s} alt="" style={{ objectPosition: objectPositions[i] }} />
            </button>
          ))}
        </div>
      </div>

      <div className="detail-sheet">
        <div className="detail-sheet__grip" aria-hidden="true" />
        <div className="detail-sheet__head">
          <div>
            <h1 className="t-h3">{product.name}</h1>
            <p className="t-caption muted" style={{ marginTop: 2 }}>
              {product.seller}
            </p>
          </div>
          <span className="t-price">{naira(product.price)}</span>
        </div>

        <p className="t-small" style={{ color: 'var(--ink-700)', marginTop: 12 }}>
          {product.description}
        </p>

        <div className="opt-row" style={{ marginTop: 20 }}>
          <span className="opt-label">
            Colour <span className="muted" style={{ fontWeight: 400 }}>{color}</span>
          </span>
          {product.colors.map((c) => (
            <button
              key={c.name}
              className={`swatch${color === c.name ? ' is-selected' : ''}`}
              style={{ background: c.hex }}
              aria-label={c.name}
              aria-pressed={color === c.name}
              onClick={() => setColor(c.name)}
            />
          ))}
        </div>

        <div className="opt-row" style={{ marginTop: 20 }}>
          <span className="opt-label">Size</span>
          {product.sizes.map((s) => (
            <button
              key={s.label}
              className={`size-chip${size === s.label ? ' is-selected' : ''}${s.soldOut ? ' is-soldout' : ''}`}
              aria-disabled={s.soldOut}
              aria-pressed={size === s.label}
              aria-label={s.soldOut ? `${s.label}, sold out` : s.label}
              onClick={() => !s.soldOut && setSize(s.label)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
          <span className="opt-label" style={{ width: 'auto' }}>
            Quantity
          </span>
          <div className="stepper" aria-label="Quantity">
            <button aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}>
              <Minus size={14} strokeWidth={2} />
            </button>
            <span className="stepper__count" aria-live="polite">
              {qty}
            </span>
            <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>
              <Plus size={14} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: 24,
            background: 'var(--surface)',
            borderRadius: 16,
            padding: 16,
            display: 'flex',
            gap: 12,
          }}
        >
          <ShoppingBag size={20} strokeWidth={1.75} color="var(--brand-500)" />
          <p className="t-small muted">
            Free returns within 7 days. Delivery in 2 to 3 days across Lagos.
          </p>
        </div>

        <div style={{ height: 96 }} />
      </div>

      <div className="sticky-bar">
        <div className="sticky-bar__total">
          <span className="sticky-bar__label">Total</span>
          <span className="t-price">{naira(product.price * qty)}</span>
        </div>
        <button className="btn btn--primary btn--cta btn--glow" style={{ flex: 1 }} onClick={onAdd}>
          Add to bag
        </button>
        <button
          className="icon-btn"
          aria-label={`Open bag, ${cartCount} items`}
          data-cart-target=""
          onClick={() => push({ name: 'checkout' })}
          style={{ border: '1px solid var(--line)', width: 48, height: 48 }}
        >
          <ShoppingBag size={20} strokeWidth={1.75} />
          {cartCount > 0 && (
            <span key={bumpCart} className="badge-count">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
