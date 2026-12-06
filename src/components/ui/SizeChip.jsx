import { cn } from '../../lib/cn'

export default function SizeChip({ size, selected = false, onSelect }) {
  const { label, soldOut } = size
  const pill = label === 'XXL'

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={soldOut}
      aria-pressed={selected}
      aria-label={soldOut ? `${label} sold out` : label}
      className={cn(
        'inline-flex h-11 items-center justify-center border text-small font-medium transition-all duration-200 ease-smooth',
        pill ? 'min-w-16 rounded-pill px-4' : 'h-11 w-11 rounded-full',
        soldOut
          ? 'border-line bg-white text-ink-400 line-through'
          : selected
            ? 'border-ink-900 bg-ink-900 text-white'
            : 'border-line bg-white text-ink-900',
      )}
    >
      {label}
    </button>
  )
}
