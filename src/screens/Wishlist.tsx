import { Heart, Search, ShoppingBag } from 'lucide-react'
import { products } from '../data/catalog'
import { useStore } from '../store'
import { useNav } from '../nav'
import { ProductCard } from '../components/ProductCard'

export function Wishlist() {
  const { wishlist, cartCount, bumpCart } = useStore()
  const { goTab, push } = useNav()
  const saved = products.filter((p) => wishlist.has(p.id))

  return (
    <div className="screen">
      <header className="topbar">
        <h1 className="t-h2">Wishlist</h1>
        <button
          className="icon-btn"
          aria-label={`Bag, ${cartCount} items`}
          data-cart-target=""
          onClick={() => push({ name: 'checkout' })}
        >
          <ShoppingBag size={22} strokeWidth={1.75} />
          {cartCount > 0 && (
            <span key={bumpCart} className="badge-count">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <div className="scroll">
        {saved.length > 0 ? (
          <>
            <p className="t-caption muted" style={{ marginBottom: 16 }}>
              {saved.length} saved {saved.length === 1 ? 'piece' : 'pieces'}
            </p>
            <div className="grid-2">
              {saved.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty">
            <span className="empty__icon">
              <Heart size={24} strokeWidth={1.75} />
            </span>
            <p className="empty__text">Nothing saved yet. Tap the heart on any piece to keep it here.</p>
            <button className="btn btn--primary" onClick={() => goTab('shop')}>
              Browse pieces
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function Profile() {
  const { cartCount, wishlist } = useStore()
  const { push, goTab } = useNav()

  const rows = [
    { label: 'Orders', note: '2 active', onClick: () => push({ name: 'orders' }) },
    { label: 'Sizes and fit', note: 'M top, 28 waist' },
    { label: 'Saved addresses', note: 'Lekki, Lagos' },
    { label: 'Payment', note: 'Card ending 4412' },
    { label: 'Notifications', note: 'Price drops on' },
  ]

  return (
    <div className="screen">
      <header className="topbar">
        <h1 className="t-h2">Profile</h1>
      </header>

      <div className="scroll">
        <section style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '8px 0 24px' }}>
          <span
            aria-hidden="true"
            style={{
              width: 64,
              height: 64,
              borderRadius: '999px',
              background: 'var(--brand-100)',
              color: 'var(--brand-700)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: '"Playfair Display", serif',
              fontWeight: 600,
              fontSize: 24,
            }}
          >
            AO
          </span>
          <div>
            <h2 className="t-h3">Amara Okafor</h2>
            <p className="t-small muted">amara.okafor@example.com</p>
          </div>
        </section>

        <div className="grid-2" style={{ gap: 12 }}>
          <div className="stat-tile">
            <p className="budget__label t-caption">In bag</p>
            <p className="t-h2 num" style={{ marginTop: 4 }}>
              {cartCount}
            </p>
          </div>
          <div className="stat-tile">
            <p className="budget__label t-caption">Saved</p>
            <p className="t-h2 num" style={{ marginTop: 4 }}>
              {wishlist.size}
            </p>
          </div>
        </div>

        <ul style={{ marginTop: 24, background: 'var(--card)', borderRadius: 20, overflow: 'hidden' }}>
          {rows.map((r, i) => (
            <li key={r.label}>
              <button
                onClick={r.onClick}
                style={{
                  display: 'flex',
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '16px 20px',
                  borderBottom: i < rows.length - 1 ? '1px solid var(--line)' : 'none',
                  textAlign: 'left',
                }}
              >
                <span className="t-small-m">{r.label}</span>
                <span className="t-caption muted">{r.note}</span>
              </button>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button className="btn btn--secondary btn--block" onClick={() => goTab('shop')}>
            <Search size={18} strokeWidth={1.75} />
            Find something new
          </button>
          <button className="btn btn--ghost btn--block">Sign out</button>
        </div>
      </div>
    </div>
  )
}
