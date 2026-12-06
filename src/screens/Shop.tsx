import { useState } from 'react'
import { Check, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react'
import { products } from '../data/catalog'
import { ProductCard } from '../components/ProductCard'
import { useStore } from '../store'
import { useNav } from '../nav'

const tabs = ['All', 'Women', 'Men', 'Shoes', 'Bags']
const filters = ['New', 'Sale', 'Zuri pick', 'Under ₦30,000']
const sorts = ['Recommended', 'Price low to high', 'Price high to low']

export function Shop() {
  const { cartCount, bumpCart } = useStore()
  const { push } = useNav()
  const [tab, setTab] = useState('All')
  const [active, setActive] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [sheet, setSheet] = useState(false)
  const [sort, setSort] = useState('Recommended')

  const toggle = (f: string) =>
    setActive((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]))

  const list = products.filter((p) => {
    if (tab !== 'All' && p.category !== tab) return false
    if (query && !`${p.name} ${p.seller}`.toLowerCase().includes(query.toLowerCase())) return false
    if (active.includes('New') && p.badge !== 'New') return false
    if (active.includes('Sale') && p.badge !== 'Sale') return false
    if (active.includes('Zuri pick') && p.badge !== 'Zuri pick') return false
    if (active.includes('Under ₦30,000') && p.price >= 30000) return false
    return true
  })

  const shown =
    sort === 'Price low to high'
      ? [...list].sort((a, b) => a.price - b.price)
      : sort === 'Price high to low'
        ? [...list].sort((a, b) => b.price - a.price)
        : list

  return (
    <div className="screen">
      <header className="topbar">
        <h1 className="t-title">Shop</h1>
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
        <div className="search-pill" style={{ marginBottom: 20 }}>
          <Search size={20} strokeWidth={1.75} className="search-icon" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blazers, sneakers, bags"
            aria-label="Search products"
          />
          <button
            className="sliders-icon"
            aria-label="Sort and filter"
            onClick={() => setSheet(true)}
          >
            <SlidersHorizontal size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="tabs" role="tablist" aria-label="Categories">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={`tab${tab === t ? ' is-active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="chip-row" style={{ marginTop: 16, marginBottom: 4 }}>
          {filters.map((f) => (
            <button
              key={f}
              className={`chip${active.includes(f) ? ' is-selected' : ''}`}
              aria-pressed={active.includes(f)}
              onClick={() => toggle(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <p className="t-caption muted" style={{ margin: '12px 0 16px' }}>
          {shown.length} {shown.length === 1 ? 'piece' : 'pieces'}
        </p>

        {shown.length > 0 ? (
          <div className="grid-2">
            {shown.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <span className="empty__icon">
              <Search size={24} strokeWidth={1.75} />
            </span>
            <p className="empty__text">No pieces match those filters</p>
            <button
              className="btn btn--secondary"
              onClick={() => {
                setActive([])
                setTab('All')
                setQuery('')
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {sheet && (
        <>
          <div className="scrim" onClick={() => setSheet(false)} />
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Sort and filter">
            <div className="sheet__handle" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 className="t-h3">Sort and filter</h2>
              <button className="icon-btn" aria-label="Close" onClick={() => setSheet(false)}>
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            <p className="opt-label" style={{ marginBottom: 12 }}>
              Sort by
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {sorts.map((s) => (
                <button
                  key={s}
                  onClick={() => setSort(s)}
                  aria-pressed={sort === s}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 16px',
                    borderRadius: 16,
                    background: sort === s ? 'var(--brand-50)' : 'var(--card)',
                    boxShadow: sort === s ? '0 0 0 2px var(--brand-500)' : '0 0 0 1px var(--line)',
                  }}
                >
                  <span className="t-small-m">{s}</span>
                  {sort === s && <Check size={18} strokeWidth={2} color="var(--brand-600)" />}
                </button>
              ))}
            </div>

            <p className="opt-label" style={{ margin: '20px 0 12px' }}>
              Show
            </p>
            <div className="opt-row">
              {filters.map((f) => (
                <button
                  key={f}
                  className={`chip${active.includes(f) ? ' is-selected' : ''}`}
                  aria-pressed={active.includes(f)}
                  onClick={() => toggle(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <button
              className="btn btn--primary btn--cta btn--glow btn--block"
              style={{ marginTop: 24 }}
              onClick={() => setSheet(false)}
            >
              Show {shown.length} {shown.length === 1 ? 'piece' : 'pieces'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
