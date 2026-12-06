import { formatMoney } from '../../lib/format'
import { cn } from '../../lib/cn'

export default function BudgetBar({ spent, budget, className }) {
  const over = spent > budget
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-baseline justify-between">
        <span className="text-caption text-ink-500">Spent</span>
        <span className={cn('text-price-sm tabular-nums', over ? 'text-error' : 'text-ink-900')}>
          {formatMoney(spent)}
          <span className="text-ink-500"> of {formatMoney(budget)}</span>
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={spent}
        aria-valuemin={0}
        aria-valuemax={budget}
        aria-label="Budget used"
        className="mt-2 h-2 overflow-hidden rounded-pill bg-brand-100"
      >
        <div
          className={cn(
            'h-full rounded-pill transition-all duration-280 ease-smooth',
            over ? 'bg-error' : 'bg-brand-500',
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      {over && <p className="mt-1.5 text-caption text-error">Over budget</p>}
    </div>
  )
}
