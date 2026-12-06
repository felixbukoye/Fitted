import { cn } from '../../lib/cn'

export default function UnderlineTabs({ items, activeId, onChange, className }) {
  return (
    <div role="tablist" className={cn('flex gap-5 border-b border-line', className)}>
      {items.map((item) => {
        const active = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              '-mb-px shrink-0 border-b-2 pb-3 text-small font-semibold transition-colors duration-200 ease-smooth',
              active ? 'border-brand-600 text-brand-600' : 'border-transparent text-ink-500',
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
