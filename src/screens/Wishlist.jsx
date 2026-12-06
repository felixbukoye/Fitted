import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import EmptyState from '../components/ui/EmptyState'
import ProductCard from '../components/ui/ProductCard'
import Toast from '../components/ui/Toast'
import PageHeader from '../components/PageHeader'
import CartButton from '../components/CartButton'
import { useStore } from '../store/StoreContext'
import { products } from '../data/mock'
import { sellerName } from '../lib/catalog'

export default function Wishlist() {
  const navigate = useNavigate()
  const { wishlist, toggleWishlist, addToCart } = useStore()
  const [toast, setToast] = useState(null)

  const items = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  function handleRemove(product) {
    toggleWishlist(product.id)
    setToast({
      message: `${product.name} removed`,
      actionLabel: 'Undo',
      productId: product.id,
    })
  }

  function handleToastAction() {
    if (toast?.productId) toggleWishlist(toast.productId)
    setToast(null)
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-full flex-col">
        <PageHeader
          title="Wishlist"
          right={
            <span className="flex items-center gap-2">
              <span className="text-small tabular-nums text-ink-500">0 items</span>
              <CartButton />
            </span>
          }
        />
        <div className="flex flex-1 flex-col justify-center px-5">
          <EmptyState
            icon={Heart}
            message="Nothing saved yet."
            actionLabel="Start shopping"
            onAction={() => navigate('/shop')}
          />
        </div>
        <Toast
          open={Boolean(toast)}
          message={toast?.message}
          actionLabel={toast?.actionLabel}
          onAction={handleToastAction}
        />
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title="Wishlist"
        right={
          <span className="flex items-center gap-2">
            <span className="text-small tabular-nums text-ink-500">
              {items.length} item{items.length === 1 ? '' : 's'}
            </span>
            <CartButton />
          </span>
        }
      />

      <div className="flex-1 px-5 pb-6 pt-2">
        <ul className="grid grid-cols-2 gap-x-3 gap-y-5">
          {items.map((product) => {
            const display = product.previousPrice
              ? { ...product, badge: 'Price drop' }
              : product
            return (
              <li key={product.id}>
                <ProductCard
                  product={display}
                  sellerName={sellerName(product.sellerId)}
                  saved
                  onOpen={() => navigate(`/product/${product.id}`)}
                  onToggleSave={() => handleRemove(product)}
                  onAdd={() => {
                    addToCart(
                      product,
                      product.sizes[0]?.label || '',
                      product.colours[0]?.name || '',
                    )
                    setToast({ message: 'Added to cart' })
                  }}
                />
              </li>
            )
          })}
        </ul>
      </div>

      <Toast
        open={Boolean(toast)}
        message={toast?.message}
        actionLabel={toast?.actionLabel}
        onAction={handleToastAction}
      />
    </div>
  )
}
