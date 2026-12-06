import { Search, SlidersHorizontal } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function SearchPill({ placeholder = 'Search', onClick, onFilter, className, ...rest }) {
  const filterButton = onFilter ? (
    <button
      type="button"
      aria-label="Filters"
      onClick={(event) => {
        event.stopPropagation()
        onFilter()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          event.stopPropagation()
          onFilter()
        }
      }}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink-900"
    >
      <SlidersHorizontal size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  ) : null

  const classes = cn(
    'flex h-[52px] w-full items-center gap-3 rounded-pill bg-white px-4 text-left shadow-s1',
    className,
  )

  if (onClick) {
    return (
      <div className={classes}>
        <button
          type="button"
          onClick={onClick}
          className="flex h-full min-w-0 flex-1 items-center gap-3 text-left"
        >
          <Search size={20} strokeWidth={1.75} className="shrink-0 text-ink-500" aria-hidden="true" />
          <span className="flex-1 truncate text-body text-ink-500">{placeholder}</span>
        </button>
        {filterButton}
      </div>
    )
  }

  return (
    <div className={classes}>
      <Search size={20} strokeWidth={1.75} className="shrink-0 text-ink-500" aria-hidden="true" />
      <label htmlFor="search-input" className="sr-only">
        Search
      </label>
      <input
        id="search-input"
        type="search"
        autoComplete="off"
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent text-body text-ink-900 outline-none placeholder:text-ink-500"
        {...rest}
      />
      {filterButton}
    </div>
  )
}
