import { Heart, Plus, Sparkles } from 'lucide-react'
import { formatMoney } from '../../lib/format'
import { cn } from '../../lib/cn'

export default function ProductCard({
  product,
  sellerName,
  saved = false,
  onOpen,
  onToggleSave,
  onAdd,
  className,
}) {
  return (
    <article className={cn('w-full', className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-20 bg-tile">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View ${product.name}, ${formatMoney(product.price)}`}
          className="absolute inset-0 z-0"
        >
          <img
            src={product.image}
            alt=""
            className="h-full w-full object-cover p-[12%]"
            loading="lazy"
          />
        </button>

        {product.badge && (
          <span className="pointer-events-none absolute left-2 top-2 z-10 inline-flex h-6 items-center gap-1 rounded-12 bg-brand-100 px-2 text-caption text-brand-700">
            {product.badge === 'Zuri pick' && <Sparkles size={12} strokeWidth={2} aria-hidden="true" />}
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={onToggleSave}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          className={cn(
            'absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm transition-all duration-200 ease-smooth active:scale-95',
            saved ? 'text-brand-600' : 'text-ink-700',
          )}
        >
          <Heart size={16} strokeWidth={1.75} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onAdd}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-2 right-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white transition-transform duration-200 ease-smooth active:scale-95"
        >
          <Plus size={18} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-3">
        <h3 className="truncate text-small font-medium text-ink-900">{product.name}</h3>
        <p className="price-sm mt-0.5">{formatMoney(product.price)}</p>
        {product.previousPrice && (
          <p className="text-caption text-ink-500 line-through">{formatMoney(product.previousPrice)}</p>
        )}
        {sellerName && <p className="mt-0.5 truncate text-caption text-ink-500">{sellerName}</p>}
      </div>
    </article>
  )
}
