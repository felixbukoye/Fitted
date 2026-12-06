import { cn } from '../../lib/cn'

export default function Toggle({ checked, onChange, label, id }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span id={id} className="text-small text-ink-900">
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={id}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-7 w-12 shrink-0 rounded-pill transition-colors duration-200 ease-smooth',
          checked ? 'bg-brand-600' : 'bg-line',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-s1 transition-all duration-200 ease-smooth',
            checked ? 'left-[22px]' : 'left-0.5',
          )}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}
