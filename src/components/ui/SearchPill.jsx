import { Search, SlidersHorizontal } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function SearchPill({ placeholder = 'Search', onClick, onFilter, className, ...rest }) {
  const content = (
    <>
      <Search size={20} strokeWidth={1.75} className="shrink-0 text-ink-500" aria-hidden="true" />
      {onClick ? (
        <span className="flex-1 truncate text-body text-ink-500">{placeholder}</span>
      ) : (
        <input
          type="search"
          placeholder={placeholder}
          aria-label={placeholder}
          className="min-w-0 flex-1 bg-transparent text-body text-ink-900 outline-none placeholder:text-ink-500"
          {...rest}
        />
      )}
      <span
        role={onFilter ? 'button' : undefined}
        tabIndex={onFilter ? 0 : undefined}
        aria-label={onFilter ? 'Filters' : undefined}
        onClick={onFilter}
        onKeyDown={
          onFilter
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onFilter()
                }
              }
            : undefined
        }
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink-900"
      >
        <SlidersHorizontal size={18} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </>
  )

  const classes = cn(
    'flex h-[52px] w-full items-center gap-3 rounded-pill bg-white px-4 text-left shadow-s1',
    className,
  )

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    )
  }

  return <div className={classes}>{content}</div>
}
