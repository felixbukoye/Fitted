import { cn } from '../../lib/cn'

export default function Chip({ selected = false, className, children, ...rest }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-pill border px-4 text-small font-medium transition-all duration-200 ease-smooth active:scale-[0.98]',
        selected
          ? 'border-ink-900 bg-ink-900 text-white'
          : 'border-line bg-white text-ink-700',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
