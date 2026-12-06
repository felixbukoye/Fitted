import { useEffect, useMemo, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import ProductCard from '../components/ui/ProductCard'
import Skeleton from '../components/ui/Skeleton'
import Toast from '../components/ui/Toast'
import BottomSheet from '../components/ui/BottomSheet'
import SizeChip from '../components/ui/SizeChip'
import { products, sellers } from '../data/mock'
import { useStore } from '../store/StoreContext'
import {
  activeFilterCount,
  defaultFilters,
  displayBadge,
  filterProducts,
  productsForCategory,
  searchProducts,
  sellerName,
  sortProducts,
} from '../lib/catalog'
import FilterSheet from './FilterSheet'
import { formatMoney } from '../lib/format'

const PAGE_SIZE = 6

export default function ProductListing() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const category = params.get('category')
  const query = params.get('q')
  const { wishlist, styleTags, toggleWishlist, addToCart } = useStore()

  const [filters, setFilters] = useState(defaultFilters)
  const [filterOpen, setFilterOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [sizeProduct, setSizeProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    setLoading(true)
    setVisible(PAGE_SIZE)
    const timer = window.setTimeout(() => setLoading(false), 600)
    return () => window.clearTimeout(timer)
  }, [category, query])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const base = useMemo(() => {
    if (query) return searchProducts(query)
    return productsForCategory(products, category)
  }, [category, query])

  const filtered = useMemo(
    () => sortProducts(filterProducts(base, filters), filters.sort),
    [base, filters],
  )

  const resultCount = (candidate) =>
    filterProducts(base, candidate).length

  const filterCount = activeFilterCount(filters)
  const shown = filtered.slice(0, visible)
  const hasMore = visible < filtered.length
  const title = query ? `“${query}”` : category || 'Products'

  function openSizeSheet(product) {
    setSizeProduct(product)
    setSelectedSize(product.sizes.find((s) => !s.soldOut)?.label || '')
  }

  function confirmAdd() {
    if (!sizeProduct || !selectedSize) return
    addToCart(sizeProduct, selectedSize, sizeProduct.colours[0]?.name)
    setSizeProduct(null)
    setToast({ message: 'Added to cart', actionLabel: 'View cart' })
  }

  return (
    <div className="flex flex-col gap-5 px-5 pb-10 pt-4">
      <p className="text-small tabular-nums text-ink-500">
        {loading ? 'Loading items' : `${filtered.length} items`}
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="relative gap-2"
          onClick={() => setFilterOpen(true)}
        >
          <SlidersHorizontal size={16} strokeWidth={1.75} aria-hidden="true" />
          Filter
          {filterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-pill bg-brand-600 px-1 text-[11px] font-semibold tabular-nums text-white">
              {filterCount}
            </span>
          )}
        </Button>
        <Chip onClick={() => setFilterOpen(true)}>
          Sort: {filters.sort === 'popular' ? 'Popular' : filters.sort === 'newest' ? 'Newest' : filters.sort === 'price-asc' ? 'Price low to high' : 'Price high to low'}
        </Chip>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <Skeleton className="aspect-[4/5] rounded-20" />
              <Skeleton className="h-4 w-3/4 rounded-12" />
              <Skeleton className="h-4 w-1/2 rounded-12" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-14 text-center">
          <p className="text-body text-ink-700">
            No results for '{query || category}'.
          </p>
          <Button size="md" onClick={() => navigate('/zuri')}>
            Ask Zuri
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            {shown.map((product) => (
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
                onAdd={() => openSizeSheet(product)}
              />
            ))}
          </div>
          {hasMore && (
            <Button
              variant="secondary"
              size="md"
              className="mt-1 w-full"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
            >
              Load more
            </Button>
          )}
        </>
      )}

      <FilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={setFilters}
        resultCount={resultCount}
      />

      <BottomSheet
        open={Boolean(sizeProduct)}
        onClose={() => setSizeProduct(null)}
        title={sizeProduct ? `Add ${sizeProduct.name}` : ''}
      >
        {sizeProduct && (
          <div className="flex flex-col gap-5 pb-2">
            <p className="text-small text-ink-500">Select a size</p>
            <div className="flex flex-wrap gap-2">
              {sizeProduct.sizes.map((size) => (
                <SizeChip
                  key={size.label}
                  size={size}
                  selected={selectedSize === size.label}
                  onSelect={() => !size.soldOut && setSelectedSize(size.label)}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <img
                src={sizeProduct.image}
                alt=""
                className="h-16 w-16 rounded-16 object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-small font-medium text-ink-900">
                  {sizeProduct.name}
                </p>
                <p className="price-sm mt-0.5">{formatMoney(sizeProduct.price)}</p>
              </div>
            </div>
            <Button size="cta" glow className="w-full" onClick={confirmAdd}>
              Add to cart
            </Button>
          </div>
        )}
      </BottomSheet>

      <Toast
        open={Boolean(toast)}
        message={toast?.message}
        actionLabel={toast?.actionLabel}
        onAction={() => {
          setToast(null)
          navigate('/cart')
        }}
      />
    </div>
  )
}
