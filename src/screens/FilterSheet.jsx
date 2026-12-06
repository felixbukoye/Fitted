import { useEffect, useState } from 'react'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import SizeChip from '../components/ui/SizeChip'
import BottomSheet from '../components/ui/BottomSheet'
import { cn } from '../lib/cn'

export default function FilterSheet({ open, onClose, filters, onApply, resultCount }) {
  const [draft, setDraft] = useState(filters)

  useEffect(() => {
    if (open) setDraft(filters)
  }, [open, filters])

  function patch(part) {
    setDraft((prev) => ({ ...prev, ...part }))
  }

  function toggleList(key, value) {
    setDraft((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }))
  }

  const sortLabels = {
    popular: 'Popular',
    newest: 'Newest',
    'price-asc': 'Price low to high',
    'price-desc': 'Price high to low',
  }

  const sizeLabels = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'UK 18']
  const colours = [
    { name: 'Black', hex: '#1D1612' },
    { name: 'White', hex: '#F7F4F0' },
    { name: 'Indigo', hex: '#2E3A59' },
    { name: 'Gold', hex: '#C9A227' },
    { name: 'Emerald', hex: '#1F7A5C' },
    { name: 'Rust', hex: '#CC4308' },
    { name: 'Olive', hex: '#5C6B4A' },
    { name: 'Tan', hex: '#B07B4F' },
  ]
  const sellers = [
    { id: 'tolu-atelier', name: 'Tolu Atelier' },
    { id: 'sole-society', name: 'Sole Society' },
    { id: 'adire-house', name: 'Adire House' },
    { id: 'oba-tailors', name: 'Oba Tailors' },
    { id: 'street-theory', name: 'Street Theory' },
  ]

  return (
    <BottomSheet open={open} onClose={onClose} title="Filter">
      <div className="flex flex-col gap-7 pb-2">
        <section aria-labelledby="sort-heading">
          <h3 id="sort-heading" className="text-small font-semibold text-ink-900">
            Sort
          </h3>
          <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
            {Object.entries(sortLabels).map(([id, label]) => (
              <Chip
                key={id}
                selected={draft.sort === id}
                onClick={() => patch({ sort: id })}
              >
                {label}
              </Chip>
            ))}
          </div>
        </section>

        <section aria-labelledby="size-heading">
          <h3 id="size-heading" className="text-small font-semibold text-ink-900">
            Size
          </h3>
          <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
            {sizeLabels.map((label) => (
              <SizeChip
                key={label}
                size={{ label }}
                selected={draft.sizes.includes(label)}
                onSelect={() => toggleList('sizes', label)}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="colour-heading">
          <h3 id="colour-heading" className="text-small font-semibold text-ink-900">
            Colour
          </h3>
          <div className="no-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
            {colours.map((colour) => {
              const selected = draft.colours.includes(colour.name)
              return (
                <button
                  key={colour.name}
                  type="button"
                  aria-pressed={selected}
                  aria-label={colour.name}
                  onClick={() => toggleList('colours', colour.name)}
                  className={cn(
                    'h-9 w-9 rounded-full border border-ink-400/30 transition-all duration-200 ease-smooth',
                    selected && 'border-brand-500 ring-2 ring-brand-500 ring-offset-[3px] ring-offset-white',
                  )}
                  style={{ backgroundColor: colour.hex }}
                />
              )
            })}
          </div>
        </section>

        <section aria-labelledby="price-heading">
          <h3 id="price-heading" className="text-small font-semibold text-ink-900">
            Price
          </h3>
          <div className="mt-3 flex items-center gap-3">
            <label className="flex-1">
              <span className="sr-only">Minimum price</span>
              <input
                type="number"
                min={0}
                max={100000}
                step={500}
                value={draft.minPrice}
                onChange={(event) => patch({ minPrice: Number(event.target.value) || 0 })}
                className="h-12 w-full rounded-16 border border-line bg-white px-3 text-body tabular-nums text-ink-900 outline-none focus:ring-2 focus:ring-brand-500"
              />
            </label>
            <span className="text-small text-ink-500">to</span>
            <label className="flex-1">
              <span className="sr-only">Maximum price</span>
              <input
                type="number"
                min={0}
                max={100000}
                step={500}
                value={draft.maxPrice}
                onChange={(event) => patch({ maxPrice: Number(event.target.value) || 100000 })}
                className="h-12 w-full rounded-16 border border-line bg-white px-3 text-body tabular-nums text-ink-900 outline-none focus:ring-2 focus:ring-brand-500"
              />
            </label>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100000}
              step={500}
              value={draft.minPrice}
              aria-label="Minimum price slider"
              onChange={(event) => {
                const value = Number(event.target.value)
                patch({ minPrice: Math.min(value, draft.maxPrice) })
              }}
              className="h-2 flex-1 accent-brand-500"
            />
            <input
              type="range"
              min={0}
              max={100000}
              step={500}
              value={draft.maxPrice}
              aria-label="Maximum price slider"
              onChange={(event) => {
                const value = Number(event.target.value)
                patch({ maxPrice: Math.max(value, draft.minPrice) })
              }}
              className="h-2 flex-1 accent-brand-500"
            />
          </div>
          <p className="mt-2 text-caption tabular-nums text-ink-500">
            ₦{draft.minPrice.toLocaleString('en-NG')} to ₦{draft.maxPrice.toLocaleString('en-NG')}
          </p>
        </section>

        <section aria-labelledby="seller-heading">
          <h3 id="seller-heading" className="text-small font-semibold text-ink-900">
            Seller
          </h3>
          <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
            {sellers.map((seller) => (
              <Chip
                key={seller.id}
                selected={draft.sellers.includes(seller.id)}
                onClick={() => toggleList('sellers', seller.id)}
              >
                {seller.name}
              </Chip>
            ))}
          </div>
        </section>

        <section aria-labelledby="stock-heading">
          <h3 id="stock-heading" className="sr-only">
            Availability
          </h3>
          <div className="flex items-center justify-between gap-3">
            <span id="stock-label" className="text-small text-ink-900">
              In stock only
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={draft.inStockOnly}
              aria-labelledby="stock-label"
              onClick={() => patch({ inStockOnly: !draft.inStockOnly })}
              className={cn(
                'relative h-7 w-12 shrink-0 rounded-pill transition-colors duration-200 ease-smooth',
                draft.inStockOnly ? 'bg-brand-600' : 'bg-line',
              )}
            >
              <span
                className={cn(
                  'absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-s1 transition-all duration-200 ease-smooth',
                  draft.inStockOnly ? 'left-[22px]' : 'left-0.5',
                )}
                aria-hidden="true"
              />
            </button>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 -mx-5 mt-6 flex items-center gap-3 border-t border-line bg-white px-5 pb-1 pt-4">
        <Button
          variant="ghost"
          size="md"
          className="flex-1"
          onClick={() =>
            setDraft({
              ...filters,
              sort: 'popular',
              sizes: [],
              colours: [],
              minPrice: 0,
              maxPrice: 100000,
              sellers: [],
              inStockOnly: false,
            })
          }
        >
          Reset
        </Button>
        <Button
          size="md"
          className="flex-[2]"
          onClick={() => {
            onApply(draft)
            onClose()
          }}
        >
          Show {resultCount(draft)} items
        </Button>
      </div>
    </BottomSheet>
  )
}
