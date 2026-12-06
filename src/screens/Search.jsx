import { useRef, useState } from 'react'
import { ChevronLeft, Search as SearchIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Chip from '../components/ui/Chip'
import { recentSearches, trendingSearches } from '../data/mock'
import { searchSuggestions } from '../lib/catalog'

export default function Search() {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')

  const trimmed = query.trim()
  const suggestions = trimmed ? searchSuggestions(trimmed) : []

  function submit(value) {
    const q = value.trim()
    if (!q) return
    navigate(`/products?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="flex min-h-full flex-col bg-white">
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-white px-5 py-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
        >
          <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <form
          className="flex h-[52px] min-w-0 flex-1 items-center gap-3 rounded-pill bg-white px-4 shadow-s1"
          onSubmit={(event) => {
            event.preventDefault()
            submit(query)
          }}
        >
          <SearchIcon size={20} strokeWidth={1.75} className="shrink-0 text-ink-500" aria-hidden="true" />
          <label htmlFor="search-input" className="sr-only">
            Search
          </label>
          <input
            id="search-input"
            ref={inputRef}
            type="search"
            autoFocus
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className="h-full min-w-0 flex-1 bg-transparent text-body text-ink-900 outline-none placeholder:text-ink-500"
          />
        </form>
      </div>

      <div className="px-5 pb-8 pt-5">
        {!trimmed && (
          <>
            <section aria-labelledby="recent-heading">
              <h2 id="recent-heading" className="text-h3 text-ink-900">
                Recent
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <Chip key={term} onClick={() => submit(term)}>
                    {term}
                  </Chip>
                ))}
              </div>
            </section>

            <section aria-labelledby="trending-heading" className="mt-7">
              <h2 id="trending-heading" className="text-h3 text-ink-900">
                Trending searches
              </h2>
              <ul className="mt-2">
                {trendingSearches.map((term) => (
                  <li key={term}>
                    <button
                      type="button"
                      onClick={() => submit(term)}
                      className="flex w-full items-center justify-between border-b border-line py-3.5 text-left text-body text-ink-900"
                    >
                      {term}
                      <SearchIcon size={16} strokeWidth={1.75} className="text-ink-400" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {trimmed && suggestions.length > 0 && (
          <ul aria-label="Search suggestions">
            {suggestions.map((item) => (
              <li key={`${item.text}-${item.category}`}>
                <button
                  type="button"
                  onClick={() =>
                    item.productId
                      ? submit(item.text)
                      : item.categoryLabel
                        ? navigate(
                            `/products?category=${encodeURIComponent(item.categoryLabel)}`,
                          )
                        : submit(item.text)
                  }
                  className="flex w-full items-center justify-between gap-3 border-b border-line py-3.5 text-left"
                >
                  <span className="min-w-0 truncate text-body text-ink-900">{item.text}</span>
                  <span className="shrink-0 rounded-pill bg-surface px-2.5 py-1 text-caption text-ink-700">
                    {item.category}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {trimmed && suggestions.length === 0 && (
          <p className="py-6 text-center text-small text-ink-500">
            Keep typing to see suggestions.
          </p>
        )}
      </div>
    </div>
  )
}
