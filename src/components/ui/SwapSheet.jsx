import BottomSheet from './BottomSheet'
import Button from './Button'
import { sellerLabel, formatDelta, itemTypeName, swapAlternatives } from '../../lib/looks'
import { formatMoney } from '../../lib/format'
import { cn } from '../../lib/cn'

export default function SwapSheet({ open, onClose, look, itemIndex, onSelect }) {
  const current = look && itemIndex != null ? look.items[itemIndex] : null
  const alternatives =
    open && look && itemIndex != null ? swapAlternatives(look, itemIndex) : []

  return (
    <BottomSheet
      open={open && Boolean(current)}
      onClose={onClose}
      title={current ? `Swap ${itemTypeName(current)}` : 'Swap item'}
    >
      <ul className="flex flex-col gap-3">
        {alternatives.map((alt) => {
          const delta = alt.price - current.price
          const negative = delta < 0
          return (
            <li
              key={alt.id}
              className="flex items-center gap-3 rounded-20 border border-line bg-white p-3"
            >
              <span className="h-16 w-16 shrink-0 overflow-hidden rounded-16 bg-tile">
                <img
                  src={alt.image}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-small font-medium text-ink-900">
                  {alt.name}
                </span>
                <span className="block truncate text-caption text-ink-500">
                  {sellerLabel(alt)}
                </span>
                <span className="mt-0.5 flex items-baseline gap-2">
                  <span className="price-sm">{formatMoney(alt.price)}</span>
                  <span
                    className={cn(
                      'text-caption tabular-nums',
                      negative ? 'text-success' : 'text-ink-500',
                    )}
                  >
                    {formatDelta(delta)}
                  </span>
                </span>
              </span>
              <Button size="sm" onClick={() => onSelect(alt)}>
                Select
              </Button>
            </li>
          )
        })}
      </ul>
      {alternatives.length === 0 && (
        <p className="py-6 text-center text-small text-ink-500">
          No other pieces in this category right now.
        </p>
      )}
    </BottomSheet>
  )
}
