import { naira } from '../data/catalog'

export function BudgetBar({
  spent,
  budget,
  label = 'Outfit budget',
}: {
  spent: number
  budget: number
  label?: string
}) {
  const pct = Math.min(100, Math.round((spent / budget) * 100))
  const over = spent > budget
  const left = Math.abs(budget - spent)

  return (
    <div className={`budget${over ? ' is-over' : ''}`}>
      <div className="budget__row">
        <span className="budget__label t-caption">{label}</span>
        <span className="budget__value">
          {naira(spent)} <span className="budget__note">of {naira(budget)}</span>
        </span>
      </div>
      <div
        className="budget__track"
        role="meter"
        aria-valuenow={spent}
        aria-valuemin={0}
        aria-valuemax={budget}
        aria-label={label}
      >
        <div className="budget__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="budget__row">
        <span className="budget__note">{over ? 'Over budget' : `${pct}% used`}</span>
        <span className="budget__note">{over ? `${naira(left)} over` : `${naira(left)} left`}</span>
      </div>
    </div>
  )
}
