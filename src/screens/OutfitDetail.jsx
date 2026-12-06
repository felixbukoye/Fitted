import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import SwapSheet from '../components/ui/SwapSheet'
import Toast from '../components/ui/Toast'
import PageHeader from '../components/PageHeader'
import CartButton from '../components/CartButton'
import { useStore } from '../store/StoreContext'
import {
  catalogLooks,
  cheaperLook,
  findLook,
  itemReason,
  lookTotal,
  recommendedSize,
  recomputeLook,
  sellerLabel,
  DEFAULT_BUDGET,
} from '../lib/looks'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

function LookSizeChip({ label, recommended, selected, soldOut, onSelect }) {
  return (
    <button
      type="button"
      disabled={soldOut}
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={recommended ? `${label}, recommended` : label}
      className={cn(
        'relative inline-flex h-8 min-w-8 items-center justify-center rounded-full border px-2 text-caption font-medium transition-all duration-200 ease-smooth active:scale-95',
        soldOut
          ? 'border-line bg-white text-ink-400 line-through'
          : selected
            ? 'border-ink-900 bg-ink-900 text-white'
            : 'border-line bg-white text-ink-900',
      )}
    >
      {label}
      {recommended && !soldOut && (
        <Sparkles
          size={10}
          strokeWidth={2}
          fill="currentColor"
          aria-hidden="true"
          className="absolute -right-1 -top-1 text-brand-500"
        />
      )}
    </button>
  )
}

export default function OutfitDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const {
    looks,
    savedLooks,
    currentLook,
    user,
    addToCart,
    update,
  } = useStore()

  const look = findLook(id, looks, savedLooks)
  const [selectedSizes, setSelectedSizes] = useState({})
  const [swapIndex, setSwapIndex] = useState(null)
  const [highlightId, setHighlightId] = useState(null)
  const [toast, setToast] = useState(null)
  const [saved, setSaved] = useState(() =>
    Boolean(savedLooks.find((l) => l.id === id)),
  )

  useEffect(() => {
    if (!look && id) {
      const seed = catalogLooks.find((l) => l.id === id)
      if (seed) {
        update({
          looks: [seed, ...looks.filter((l) => l.id !== seed.id)],
          currentLook: seed,
        })
      }
    }
  }, [id, look, looks, update])

  useEffect(() => {
    setSaved(Boolean(savedLooks.find((l) => l.id === id)))
  }, [id, savedLooks])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!highlightId) return undefined
    const timer = window.setTimeout(() => setHighlightId(null), 900)
    return () => window.clearTimeout(timer)
  }, [highlightId])

  const sizesFor = useMemo(() => {
    const map = {}
    if (!look) return map
    look.items.forEach((item) => {
      const rec = recommendedSize(item, user)
      const current = selectedSizes[item.id] || rec || item.sizes[0]?.label || ''
      map[item.id] = { rec, current }
    })
    return map
  }, [look, user, selectedSizes])

  if (!look) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-white px-5 text-center">
        <p className="text-body text-ink-700">Look not found.</p>
        <Button onClick={() => navigate('/zuri')}>Ask Zuri</Button>
      </div>
    )
  }

  const total = lookTotal(look)
  const budget = look.budget ?? DEFAULT_BUDGET
  const remaining = budget - total
  const over = total > budget
  const pct = budget > 0 ? Math.min(100, Math.round((total / budget) * 100)) : 0
  const isSaved = saved

  function persistLook(next) {
    const upsert = (list) =>
      list.some((l) => l.id === next.id)
        ? list.map((l) => (l.id === next.id ? next : l))
        : [next, ...list]
    update({
      looks: upsert(looks),
      savedLooks: savedLooks.some((l) => l.id === next.id)
        ? savedLooks.map((l) => (l.id === next.id ? next : l))
        : savedLooks,
      currentLook:
        currentLook?.id === next.id || !currentLook ? next : currentLook,
    })
  }

  function handleToggleSave() {
    if (isSaved) {
      update({ savedLooks: savedLooks.filter((l) => l.id !== look.id) })
      setSaved(false)
      setToast({ message: 'Removed from saved looks' })
      return
    }
    const snapshot = recomputeLook(look)
    update({ savedLooks: [snapshot, ...savedLooks.filter((l) => l.id !== look.id)] })
    setSaved(true)
    setToast({ message: 'Look saved' })
  }

  function handleSwapSelect(product) {
    const items = look.items.map((item, i) => (i === swapIndex ? product : item))
    const next = recomputeLook({ ...look, items })
    persistLook(next)
    setSwapIndex(null)
    setHighlightId(product.id)
  }

  function handleRemove(index) {
    const items = look.items.filter((_, i) => i !== index)
    persistLook(recomputeLook({ ...look, items }))
  }

  function handleMakeCheaper() {
    const next = cheaperLook(look)
    if (!next) {
      setToast({ message: 'No cheaper piece available' })
      return
    }
    const stable = { ...look, items: next.items }
    persistLook(recomputeLook(stable))
    const replaced = next.items.find(
      (item) => !look.items.some((old) => old.id === item.id),
    )
    if (replaced) setHighlightId(replaced.id)
    setToast({ message: 'Swapped for a lower price' })
  }

  function handleAddAll() {
    look.items.forEach((item) => {
      const size = sizesFor[item.id]?.current || item.sizes[0]?.label || ''
      const colour = item.colours?.[0]?.name || ''
      addToCart(item, size, colour)
    })
    setToast({
      message: `${look.items.length} item${
        look.items.length === 1 ? '' : 's'
      } added to cart`,
      actionLabel: 'View cart',
      onAction: () => {
        setToast(null)
        navigate('/cart')
      },
    })
  }

  return (
    <div className="flex h-full flex-col bg-surface">
      <PageHeader
        title={look.name}
        right={
          <span className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSave}
              aria-pressed={isSaved}
              aria-label={isSaved ? 'Unsave look' : 'Save look'}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
            >
              <Heart
                size={20}
                strokeWidth={1.75}
                fill={isSaved ? 'currentColor' : 'none'}
                aria-hidden="true"
                className={isSaved ? 'text-brand-600' : ''}
              />
            </button>
            <CartButton />
          </span>
        }
      />

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-2">
        <div className="grid aspect-square grid-cols-2 gap-1 overflow-hidden rounded-24 bg-tile">
          {look.items.slice(0, 4).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/product/${item.id}`)}
              aria-label={`View ${item.name}`}
              className="h-full w-full overflow-hidden"
            >
              <img
                src={item.image}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
          {look.items.length === 0 && (
            <div className="col-span-2 flex h-full items-center justify-center text-small text-ink-500">
              No items left
            </div>
          )}
        </div>

        <section aria-label="Budget" className="mt-4 rounded-24 bg-white p-4 shadow-s1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-small font-semibold text-ink-900">Total</span>
            <span
              className={cn('price', over && 'text-error')}
            >
              {formatMoney(total)}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={total}
            aria-valuemin={0}
            aria-valuemax={budget}
            aria-label="Budget used"
            className="mt-3 h-2 overflow-hidden rounded-pill bg-brand-100"
          >
            <div
              className={cn(
                'h-full rounded-pill transition-all duration-280 ease-smooth',
                over ? 'bg-error' : 'bg-brand-500',
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
          {over ? (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-small tabular-nums text-error">
                {formatMoney(total - budget)} over budget
              </p>
              <button
                type="button"
                onClick={handleMakeCheaper}
                className="text-small font-semibold text-brand-600"
              >
                Make it cheaper
              </button>
            </div>
          ) : (
            <p className="mt-2 text-small tabular-nums text-ink-700">
              {formatMoney(remaining)} left of {formatMoney(budget)}
            </p>
          )}
        </section>

        <section aria-label="Items" className="mt-4">
          <ul className="flex flex-col gap-3">
            {look.items.map((item, index) => {
              const { rec, current } = sizesFor[item.id] || {}
              const highlighted = highlightId === item.id
              return (
                <motion.li
                  key={`${item.id}-${index}`}
                  animate={{
                    backgroundColor: highlighted
                      ? 'rgba(253, 227, 211, 1)'
                      : 'rgba(255, 255, 255, 1)',
                  }}
                  transition={{ duration: reduceMotion ? 0.15 : 0.35 }}
                  className="rounded-24 p-3 shadow-s1"
                >
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${item.id}`)}
                      aria-label={`View ${item.name}`}
                      className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-16 bg-tile"
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-small font-medium text-ink-900">
                            {item.name}
                          </h3>
                          <p className="truncate text-caption text-ink-500">
                            {sellerLabel(item)}
                          </p>
                        </div>
                        <span className="price-sm shrink-0">{formatMoney(item.price)}</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.sizes.map((size) => (
                          <LookSizeChip
                            key={size.label}
                            label={size.label}
                            recommended={rec === size.label}
                            selected={current === size.label}
                            soldOut={size.soldOut}
                            onSelect={() =>
                              setSelectedSizes((prev) => ({
                                ...prev,
                                [item.id]: size.label,
                              }))
                            }
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-caption text-ink-500">
                        {itemReason(look, item)}
                      </p>
                      <div className="mt-1 flex gap-1">
                        <button
                          type="button"
                          onClick={() => setSwapIndex(index)}
                          className="min-h-11 rounded-12 px-3 py-2 text-small font-semibold text-brand-600"
                        >
                          Swap
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemove(index)}
                          className="min-h-11 rounded-12 px-3 py-2 text-small font-semibold text-ink-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ul>
          {look.items.length === 0 && (
            <div className="rounded-24 bg-white p-6 text-center shadow-s1">
              <p className="text-small text-ink-500">This look has no items.</p>
              <Button className="mt-3" onClick={() => navigate('/zuri')}>
                Ask Zuri
              </Button>
            </div>
          )}
        </section>
      </div>

      <div className="z-20 shrink-0 border-t border-line bg-white px-5 pb-5 pt-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-caption text-ink-500">Total</p>
            <p className="price">{formatMoney(total)}</p>
          </div>
          <Button
            size="cta"
            glow
            disabled={look.items.length === 0}
            onClick={handleAddAll}
            className="min-w-[168px]"
          >
            Add all to cart
          </Button>
        </div>
      </div>

      <SwapSheet
        open={swapIndex != null}
        onClose={() => setSwapIndex(null)}
        look={look}
        itemIndex={swapIndex}
        onSelect={handleSwapSelect}
      />

      <Toast
        open={Boolean(toast)}
        message={toast?.message}
        actionLabel={toast?.actionLabel}
        onAction={toast?.onAction}
      />
    </div>
  )
}
