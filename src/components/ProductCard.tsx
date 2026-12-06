import { useState } from 'react'
import { Heart, Plus, Sparkles } from 'lucide-react'
import type { Product } from '../data/catalog'
import { naira } from '../data/catalog'
import { useStore } from '../store'
import { useNav } from '../nav'
import { flyToCart } from '../lib/fly'

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { wishlist, toggleWishlist, addToCart, showToast } = useStore()
  const { push } = useNav()
  const [pop, setPop] = useState(false)
  const saved = wishlist.has(product.id)

  const open = () => push({ name: 'product', productId: product.id })

  const onHeart = () => {
    toggleWishlist(product.id)
    if (!saved) {
      setPop(true)
      window.setTimeout(() => setPop(false), 320)
    }
  }

  const onAdd = () => {
    const size = product.sizes.find((s) => !s.soldOut)?.label ?? 'One size'
    addToCart(product.id, size, product.colors[0].name)
    flyToCart(document.querySelector<HTMLImageElement>(`[data-fly="${product.id}"]`))
    showToast('Added to bag', { actionLabel: 'View bag', action: () => push({ name: 'checkout' }) })
  }

  return (
    <div
      className="product-card"
      style={{ animation: `rise 300ms var(--ease) both`, animationDelay: `${Math.min(index, 5) * 30}ms` }}
    >
      <div className="product-card__media">
        <button className="product-card__open" onClick={open} aria-label={`View ${product.name}`}>
          <img src={product.image} alt="" data-fly={product.id} loading="lazy" />
        </button>
        {product.badge && (
          <div className="product-card__badges">
            <span className="badge-pill">
              {product.badge === 'Zuri pick' && <Sparkles size={11} strokeWidth={2} />}
              {product.badge}
            </span>
          </div>
        )}
        <button
          className={`product-card__heart${saved ? ' is-on' : ''}${pop ? ' is-pop' : ''}`}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          aria-pressed={saved}
          onClick={onHeart}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} strokeWidth={1.75} />
        </button>
        <button className="product-card__add" aria-label={`Add ${product.name} to bag`} onClick={onAdd}>
          <Plus size={18} strokeWidth={2} />
        </button>
      </div>
      <button className="product-card__info" onClick={open}>
        <span className="product-card__name">{product.name}</span>
        <span className="product-card__price t-price-sm">{naira(product.price)}</span>
        <span className="product-card__seller">{product.seller}</span>
      </button>
    </div>
  )
}
