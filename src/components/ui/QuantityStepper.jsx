import { Minus, Plus } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function QuantityStepper({ value, onChange, min = 1, max = 99, className }) {
  return (
    <div
      className={cn('inline-flex h-8 items-center gap-1 rounded-pill bg-surface px-1', className)}
      role="group"
      aria-label="Quantity"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex h-7 w-7 items-center justify-center rounded-full text-ink-900 disabled:opacity-40"
      >
        <Minus size={14} strokeWidth={2} aria-hidden="true" />
      </button>
      <span className="min-w-6 text-center text-small font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="flex h-7 w-7 items-center justify-center rounded-full text-ink-900 disabled:opacity-40"
      >
        <Plus size={14} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}
