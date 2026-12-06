import { useEffect, useRef, useState } from 'react'
import { Bell, Search, ShoppingBag, SlidersHorizontal } from 'lucide-react'
import { categories, products } from '../data/catalog'
import { useStore } from '../store'
import { useNav } from '../nav'
import { ProductCard } from '../components/ProductCard'
import { OutfitCard } from '../components/OutfitCard'
import { outfits } from '../data/catalog'

const slides = [
  { tag: 'New this week', headline: 'Warm tones' },
  { tag: 'Zuri picks', headline: 'Fresh drop' },
]

export function Home() {
  const { cartCount, bumpCart } = useStore()
  const { goTab, push } = useNav()
  const [slide, setSlide] = useState(0)
  const [loading, setLoading] = useState(true)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(t)
  }, [])

  const newIn = products.filter((p) => p.badge === 'New' || p.badge === 'Zuri pick')
  const popular = products.slice(2, 8)

  return (
    <div className="screen">
      <header className="topbar">
        <span className="t-wordmark">Fitted</span>
        <div className="topbar__actions">
          <button className="icon-btn" aria-label="Notifications">
            <Bell size={22} strokeWidth={1.75} />
          </button>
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
        </div>
      </header>

      <div className="scroll">
        <button className="search-pill" onClick={() => goTab('shop')} aria-label="Search products">
          <Search size={20} strokeWidth={1.75} className="search-icon" />
          <span style={{ flex: 1 }}>Search blazers, sneakers, bags</span>
          <span className="sliders-icon" aria-hidden="true">
            <SlidersHorizontal size={18} strokeWidth={1.75} />
          </span>
        </button>

        <section className="hero" aria-label="Featured">
          <img className="hero__photo" src="/img/hero-main.jpg" alt="Model wearing an orange blazer" />
          <div className="hero__veil" />
          <div className="hero__content">
            <div>
              <p className="hero__tag t-overline">{slides[slide].tag}</p>
              <h1 className="hero__headline t-display">{slides[slide].headline}</h1>
            </div>
            <div className="hero__footer">
              <button className="btn btn--dark" onClick={() => goTab('shop')}>
                Shop now
              </button>
              <div className="hero__dots" role="tablist" aria-label="Hero slides">
                {slides.map((s, i) => (
                  <button
                    key={s.tag}
                    role="tab"
                    aria-selected={i === slide}
                    aria-label={`Slide ${i + 1}`}
                    className={`hero__dot${i === slide ? ' is-active' : ''}`}
                    onClick={() => setSlide(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-label="Categories">
          <div className="row-scroll">
            {categories.map((c) => (
              <button key={c.id} className="cat-tile" onClick={() => goTab('shop')}>
                <span className="cat-tile__circle">
                  <img src={c.image} alt="" loading="lazy" />
                </span>
                <span className="cat-tile__label">{c.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="t-h2">New in</h2>
            <button className="btn btn--ghost btn--sm" onClick={() => goTab('shop')}>
              See all
            </button>
          </div>
          <div className="row-scroll">
            {newIn.map((p, i) => (
              <div key={p.id} style={{ width: 160 }}>
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="t-h2">Looks by Zuri</h2>
            <button className="btn btn--ghost btn--sm" onClick={() => goTab('zuri')}>
              Ask Zuri
            </button>
          </div>
          <div className="row-scroll">
            {outfits.map((o) => (
              <OutfitCard key={o.id} outfit={o} />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2 className="t-h2">Trending now</h2>
          </div>
          <div className="grid-2" ref={gridRef} aria-busy={loading}>
            {loading
              ? Array.from({ length: 4 }, (_, i) => (
                  <div key={i}>
                    <div className="skeleton" style={{ aspectRatio: '4 / 5' }} />
                    <div className="skeleton" style={{ height: 14, borderRadius: 6, marginTop: 12, width: '80%' }} />
                    <div className="skeleton" style={{ height: 14, borderRadius: 6, marginTop: 8, width: '50%' }} />
                  </div>
                ))
              : popular.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>

      </div>
    </div>
  )
}
