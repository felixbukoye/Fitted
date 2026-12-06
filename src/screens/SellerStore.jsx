import { useState } from 'react'
import { MapPin, Star } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import ProductCard from '../components/ui/ProductCard'
import Stars from '../components/ui/Stars'
import { products, sellers, sellerCopy } from '../data/mock'
import { displayBadge, sellerName } from '../lib/catalog'
import { useStore } from '../store/StoreContext'
import { cn } from '../lib/cn'

export default function SellerStore() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { wishlist, styleTags, toggleWishlist } = useStore()
  const [tab, setTab] = useState('products')
  const [following, setFollowing] = useState(false)

  const seller = sellers.find((s) => s.id === id)
  const sellerProducts = products.filter((p) => p.sellerId === id)
  const copy = sellerCopy[id] || {
    about: ['Quality pieces from a trusted seller.', 'Shipping across Nigeria.'],
  }

  if (!seller) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 px-5 py-16 text-center">
        <p className="text-body text-ink-700">Store not found.</p>
        <Button onClick={() => navigate('/shop')}>Back to shop</Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col pb-10">
      <div className="bg-gradient-to-br from-brand-50 to-brand-100 px-5 pb-6 pt-5">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white font-serif text-h2 text-brand-700 shadow-s1"
          >
            {seller.name.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-title text-ink-900">{seller.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-small text-ink-700">
              <span className="flex items-center gap-1">
                <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
                {seller.city}
              </span>
              <span className="flex items-center gap-1 tabular-nums">
                <Star size={14} className="fill-brand-500 text-brand-500" aria-hidden="true" />
                {seller.rating.toFixed(1)}
              </span>
            </div>
          </div>
          <Button
            variant={following ? 'secondary' : 'dark'}
            size="sm"
            onClick={() => setFollowing((v) => !v)}
          >
            {following ? 'Following' : 'Follow'}
          </Button>
        </div>
      </div>

      <div className="px-5">
        <div role="tablist" aria-label="Store sections" className="mt-4">
          <div className="flex gap-5 border-b border-line">
            {[
              { id: 'products', label: 'Products' },
              { id: 'about', label: 'About' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  '-mb-px border-b-2 pb-3 text-small font-semibold transition-colors duration-200 ease-smooth',
                  tab === item.id
                    ? 'border-brand-600 text-brand-600'
                    : 'border-transparent text-ink-500',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'products' ? (
          <div className="mt-5 grid grid-cols-2 gap-3">
            {sellerProducts.map((product) => (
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
        ) : (
          <div className="mt-5 flex flex-col gap-3">
            {copy.about.map((line) => (
              <p key={line} className="text-body text-ink-700">
                {line}
              </p>
            ))}
            <div className="mt-2 flex items-center gap-2 text-small text-ink-500">
              <Stars value={seller.rating} />
              <span className="tabular-nums">{seller.rating.toFixed(1)} seller rating</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
