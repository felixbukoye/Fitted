import { useEffect, useState } from 'react'
import { Bell, Bot } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import CartButton from '../components/CartButton'
import CategoryTile from '../components/ui/CategoryTile'
import HeroBanner from '../components/ui/HeroBanner'
import ProductCard from '../components/ui/ProductCard'
import Skeleton from '../components/ui/Skeleton'
import SearchPill from '../components/ui/SearchPill'
import Toast from '../components/ui/Toast'
import FilterSheet from './FilterSheet'
import { useStore } from '../store/StoreContext'
import { categories, categoryOrder, heroImage, products } from '../data/mock'
import { defaultFilters, displayBadge, filterProducts, sellerName } from '../lib/catalog'

export default function Home() {
  const navigate = useNavigate()
  const { user, wishlist, styleTags, toggleWishlist } = useStore()
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState(defaultFilters)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const firstName = user.firstName || user.name.split(' ')[0]
  const ordered = categoryOrder
    .map((label) => categories.find((c) => c.label === label))
    .filter(Boolean)
    .slice(0, 6)

  const featured = products.slice(0, 4)

  if (loading) {
    return (
      <div
        className="flex flex-col gap-6 px-5 pb-8 pt-6"
        aria-busy="true"
        aria-label="Loading home"
      >
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-12 w-40 rounded-16" />
          <div className="flex gap-2">
            <Skeleton className="h-11 w-11 rounded-full" />
            <Skeleton className="h-11 w-11 rounded-full" />
          </div>
        </div>
        <Skeleton className="h-44 w-full rounded-24" />
        <div className="grid grid-cols-3 gap-x-3 gap-y-5 justify-items-center">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex w-24 flex-col items-center gap-2">
              <Skeleton className="h-20 w-20 rounded-full" />
              <Skeleton className="h-3 w-16 rounded-12" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <Skeleton className="aspect-[4/5] w-full rounded-20" />
              <Skeleton className="h-4 w-3/4 rounded-12" />
              <Skeleton className="h-4 w-1/2 rounded-12" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 px-5 pb-8 pt-6">
      <header className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-baseline gap-1.5">
          <span className="shrink-0 text-h2 font-normal text-ink-500">Hello,</span>
          <h1 className="truncate text-h2 font-semibold text-ink-900">{firstName}</h1>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setToast({ message: 'Demo only.' })}
            aria-label="Notifications"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
          >
            <Bell size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <CartButton />
        </div>
      </header>

      <div>
        <h2 className="sr-only">Featured</h2>
        <HeroBanner
          tag="New season"
          headline="Dress for the moment"
          image={heroImage}
          ctaLabel="Shop now"
          onCta={() => navigate('/shop')}
        />
      </div>

      <SearchPill
        placeholder="Search products"
        onClick={() => navigate('/search')}
        onFilter={() => setFilterOpen(true)}
      />

      <section aria-labelledby="home-categories">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="home-categories" className="text-h3 text-ink-900">
            Browse categories
          </h2>
          <button
            type="button"
            onClick={() => navigate('/categories')}
            className="min-h-11 px-1 py-2 text-small font-semibold text-brand-600"
          >
            View all
          </button>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-5 justify-items-center">
          {ordered.map((category) => (
            <CategoryTile
              key={category.id}
              size="lg"
              label={category.label}
              image={category.image}
              onClick={() =>
                navigate(`/shop?category=${encodeURIComponent(category.label)}`)
              }
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="home-featured">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="home-featured" className="text-h3 text-ink-900">
            Fresh picks
          </h2>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="min-h-11 px-1 py-2 text-small font-semibold text-brand-600"
          >
            See all
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={{
                ...product,
                badge: displayBadge(product, styleTags),
              }}
              sellerName={sellerName(product.sellerId)}
              saved={wishlist.includes(product.id)}
              onOpen={() => navigate(`/product/${product.id}`)}
              onToggleSave={() => toggleWishlist(product.id)}
              onAdd={() => navigate(`/product/${product.id}`)}
            />
          ))}
        </div>
      </section>

      <section aria-label="Zuri" className="rounded-24 bg-brand-50 p-5">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
            style={{ background: 'linear-gradient(135deg, #F26B1D 0%, #CC4308 100%)' }}
          >
            <Bot size={18} strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-h3 text-ink-900">Ask Zuri</h2>
            <p className="mt-1 text-small text-ink-700">
              Tell Zuri the occasion and budget for outfit ideas.
            </p>
            <Button size="sm" className="mt-3" onClick={() => navigate('/zuri')}>
              Start a chat
            </Button>
          </div>
        </div>
      </section>

      <Toast open={Boolean(toast)} message={toast?.message} />

      <FilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={(next) => {
          setFilters(next)
          setFilterOpen(false)
          navigate('/shop', { state: { filters: next } })
        }}
        resultCount={(candidate) => filterProducts(products, candidate).length}
      />
    </div>
  )
}
