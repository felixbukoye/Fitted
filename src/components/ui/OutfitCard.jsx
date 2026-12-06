import { formatMoney } from '../../lib/format'
import Button from './Button'
import { cn } from '../../lib/cn'

export default function OutfitCard({
  look,
  onOpen,
  onAdd,
  actionLabel = 'Add to bag',
  className,
}) {
  const total = look.items.reduce((sum, item) => sum + (item.price ?? 0), 0)

  return (
    <article className={cn('w-full rounded-24 bg-white p-3 shadow-s2', className)}>
      <button type="button" onClick={onOpen} aria-label={`Open look ${look.name}`} className="block w-full">
        <span className="grid aspect-square grid-cols-2 gap-1 overflow-hidden rounded-16">
          {look.items.slice(0, 4).map((item, i) => (
            <img
              key={i}
              src={item.image}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ))}
        </span>
      </button>
      <div className="mt-3">
        <h3 className="text-h3 text-ink-900">{look.name}</h3>
        <p className="mt-1 text-small tabular-nums text-ink-500">
          {look.items.length} items, {formatMoney(total)}
        </p>
        {onAdd && (
          <Button size="sm" className="mt-3 w-full" onClick={onAdd}>
            {actionLabel}
          </Button>
        )}
      </div>
    </article>
  )
}
