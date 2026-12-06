import { useEffect, useMemo, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import Chip from '../components/ui/Chip'
import ProductCard from '../components/ui/ProductCard'
import SearchPill from '../components/ui/SearchPill'
import Toast from '../components/ui/Toast'
import { categories, products } from '../data/mock'
import { useStore } from '../store/StoreContext'
import {
  activeFilterCount,
  defaultFilters,
  displayBadge,
  filterProducts,
  sellerName,
  sortProducts,
} from '../lib/catalog'
import FilterSheet from './FilterSheet'

export default function Shop() {
  const navigate = useNavigate()
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const activeCategory = params.get('category') || ''
  const { wishlist, styleTags, toggleWishlist } = useStore()

  const [filters, setFilters] = useState(location.state?.filters || defaultFilters)
  const [filterOpen, setFilterOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const categoryLabels = useMemo(() => categories.map((c) => c.label), [])

  const base = useMemo(() => {
    if (!activeCategory) return products
    return products.filter((p) => p.categories.includes(activeCategory))
  }, [activeCategory])

  const shown = useMemo(
    () => sortProducts(filterProducts(base, filters), filters.sort),
    [base, filters],
  )

  const filterCount = activeFilterCount(filters)

  const resultCount = (candidate) => filterProducts(base, candidate).length

  function selectCategory(label) {
    if (label === activeCategory) {
      setParams({})
      return
    }
    setParams({ category: label })
  }

  function clearFilters() {
    setFilters(defaultFilters)
    setToast({ message: 'Filters cleared' })
  }

  return (
    <div className="flex flex-col gap-4 px-5 pb-10 pt-6">
      <h1 className="font-serif text-title text-ink-900">Shop</h1>

      <SearchPill
        placeholder="Search products"
        onClick={() => navigate('/search')}
        onFilter={() => setFilterOpen(true)}
      />

      <section aria-label="Category filter">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-small font-semibold text-ink-900">Category</h2>
          <button
            type="button"
            onClick={() => navigate('/categories')}
            className="min-h-11 px-1 py-2 text-small font-semibold text-brand-600"
          >
            All categories
          </button>
        </div>
        <div className="no-scrollbar -mx-5 mt-2 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1">
          <Chip
            selected={activeCategory === ''}
            onClick={() => selectCategory('')}
          >
            All
          </Chip>
          {categoryLabels.map((label) => (
            <Chip
              key={label}
              selected={activeCategory === label}
              onClick={() => selectCategory(label)}
            >
              {label}
            </Chip>
          ))}
        </div>
      </section>

      <div className="flex items-center justify-between gap-3">
        <p className="text-small tabular-nums text-ink-500" aria-live="polite">
          {activeCategory
            ? `${shown.length} item${shown.length === 1 ? '' : 's'} in ${activeCategory}`
            : `${shown.length} items`}
        </p>
        {filterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="min-h-11 text-small font-semibold text-brand-600"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className="relative flex h-10 items-center gap-2 rounded-pill border border-line bg-white px-4 text-small font-medium text-ink-900"
        >
          <SlidersHorizontal size={16} strokeWidth={1.75} aria-hidden="true" />
          Filter
          {filterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-pill bg-brand-600 px-1 text-[11px] font-semibold tabular-nums text-white">
              {filterCount}
            </span>
          )}
        </button>
        <Chip onClick={() => setFilterOpen(true)}>
          Sort: {filters.sort === 'popular' ? 'Popular' : filters.sort === 'newest' ? 'Newest' : filters.sort === 'price-asc' ? 'Price low to high' : 'Price high to low'}
        </Chip>
      </div>

      {shown.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-14 text-center">
          <p className="text-body text-ink-700">
            No products match.
          </p>
          <button
            type="button"
            onClick={() => {
              clearFilters()
              if (activeCategory) selectCategory('')
            }}
            className="min-h-11 rounded-pill bg-brand-600 px-6 py-3 text-body font-semibold text-white"
          >
            Show all products
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-5">
          {shown.map((product) => (
            <li key={product.id}>
              <ProductCard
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
            </li>
          ))}
        </ul>
      )}

      <FilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={setFilters}
        resultCount={resultCount}
      />

      {toast && (
        <Toast open message={toast.message} />
      )}
    </div>
  )
}
