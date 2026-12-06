import { cn } from '../../lib/cn'

export default function SizeChip({ size, selected = false, onSelect }) {
  const { label, soldOut } = size
  const pill = label === 'XXL' || soldOut

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={soldOut}
      aria-pressed={selected}
      aria-label={soldOut ? `${label}, sold out` : label}
      title={soldOut ? 'Sold out' : label}
      className={cn(
        'inline-flex h-11 min-w-11 items-center justify-center gap-1 border text-small font-medium transition-all duration-200 ease-smooth',
        pill ? 'rounded-pill px-3' : 'w-11 rounded-full',
        soldOut
          ? 'border-line bg-surface text-ink-500 line-through'
          : selected
            ? 'border-ink-900 bg-ink-900 text-white'
            : 'border-line bg-white text-ink-900',
      )}
    >
      {label}
      {soldOut && (
        <span className="sr-only">sold out</span>
      )}
    </button>
  )
}
