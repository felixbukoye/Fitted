import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import Input from '../components/ui/Input'
import Swatch from '../components/ui/Swatch'
import Toggle from '../components/ui/Toggle'
import BottomSheet from '../components/ui/BottomSheet'
import { useStore } from '../store/StoreContext'
import { styleTagOptions } from '../data/mock'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'

const sizeOptions = {
  dress: ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'UK 18'],
  shoes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42'],
  top: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
}

const sizeLabels = {
  dress: 'Dress',
  shoes: 'Shoes',
  top: 'Top',
}

const favouriteColours = [
  { name: 'Gold', hex: '#C9A227' },
  { name: 'Indigo', hex: '#2E3A59' },
  { name: 'Orange', hex: '#F26B1D' },
  { name: 'Cream', hex: '#F5EDE3' },
  { name: 'Emerald', hex: '#1F7A5C' },
  { name: 'Wine', hex: '#7B2D43' },
  { name: 'Black', hex: '#1D1612' },
  { name: 'White', hex: '#F7F4F0' },
]

const BUDGET_MIN = 5000
const BUDGET_MAX = 200000
const BUDGET_STEP = 5000

function cycleSize(key, current) {
  const options = sizeOptions[key]
  const index = options.indexOf(current)
  return options[(index + 1) % options.length]
}

function DualRange({ min, max, onChange }) {
  const minPct = ((min - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100
  const maxPct = ((max - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100

  function handleMin(value) {
    onChange({ min: Math.min(value, max - BUDGET_STEP), max })
  }

  function handleMax(value) {
    onChange({ min, max: Math.max(value, min + BUDGET_STEP) })
  }

  return (
    <div className="pt-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-small font-semibold tabular-nums text-ink-900">
          {formatMoney(min)}
        </span>
        <span className="text-small font-semibold tabular-nums text-ink-900">
          {formatMoney(max)}
        </span>
      </div>
      <div className="relative mt-4 h-2">
        <div className="absolute inset-x-0 top-0 h-2 rounded-pill bg-line" aria-hidden="true" />
        <div
          className="absolute top-0 h-2 rounded-pill bg-brand-500"
          style={{ left: `${minPct}%`, right: `${100 - maxPct}%` }}
          aria-hidden="true"
        />
        <input
          type="range"
          min={BUDGET_MIN}
          max={BUDGET_MAX}
          step={BUDGET_STEP}
          value={min}
          onChange={(event) => handleMin(Number(event.target.value))}
          aria-label="Minimum budget"
          aria-valuetext={formatMoney(min)}
          className="pointer-events-none absolute inset-x-0 top-0 h-2 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-brand-600 [&::-webkit-slider-thumb]:shadow-s1 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-brand-600"
        />
        <input
          type="range"
          min={BUDGET_MIN}
          max={BUDGET_MAX}
          step={BUDGET_STEP}
          value={max}
          onChange={(event) => handleMax(Number(event.target.value))}
          aria-label="Maximum budget"
          aria-valuetext={formatMoney(max)}
          className="pointer-events-none absolute inset-x-0 top-0 h-2 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-brand-600 [&::-webkit-slider-thumb]:shadow-s1 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-brand-600"
        />
      </div>
    </div>
  )
}

export default function StyleProfile() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const {
    user,
    measurements,
    styleTags,
    favouriteColours: savedColours,
    budgetRange,
    zuriSettings,
    zuriConversation,
    clearZuriHistory,
    update,
  } = useStore()

  const [sizes, setSizes] = useState({ ...user.sizes })
  const [formMeasurements, setFormMeasurements] = useState({
    bust: measurements.bust,
    waist: measurements.waist,
    hips: measurements.hips,
  })
  const [tags, setTags] = useState([...styleTags])
  const [colours, setColours] = useState([...savedColours])
  const [range, setRange] = useState({ ...budgetRange })
  const [settings, setSettings] = useState({ ...zuriSettings })
  const [confirmClear, setConfirmClear] = useState(false)
  const [savedFlash, setSavedFlash] = useState(false)

  const dirty = useMemo(() => {
    return (
      JSON.stringify(sizes) !== JSON.stringify(user.sizes) ||
      Number(formMeasurements.bust) !== measurements.bust ||
      Number(formMeasurements.waist) !== measurements.waist ||
      Number(formMeasurements.hips) !== measurements.hips ||
      JSON.stringify([...tags].sort()) !== JSON.stringify([...styleTags].sort()) ||
      JSON.stringify([...colours].sort()) !== JSON.stringify([...savedColours].sort()) ||
      range.min !== budgetRange.min ||
      range.max !== budgetRange.max ||
      settings.useOrderHistory !== zuriSettings.useOrderHistory ||
      settings.saveConversations !== zuriSettings.saveConversations
    )
  }, [
    sizes,
    formMeasurements,
    tags,
    colours,
    range,
    settings,
    user.sizes,
    measurements,
    styleTags,
    savedColours,
    budgetRange,
    zuriSettings,
  ])

  useEffect(() => {
    if (!savedFlash) return undefined
    const timer = window.setTimeout(() => setSavedFlash(false), 1800)
    return () => window.clearTimeout(timer)
  }, [savedFlash])

  function toggleTag(tag) {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    )
  }

  function toggleColour(name) {
    setColours((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    )
  }

  function handleSave() {
    update({
      user: { ...user, sizes: { ...sizes } },
      measurements: {
        ...measurements,
        bust: Number(formMeasurements.bust) || measurements.bust,
        waist: Number(formMeasurements.waist) || measurements.waist,
        hips: Number(formMeasurements.hips) || measurements.hips,
      },
      styleTags: [...tags],
      favouriteColours: [...colours],
      budgetRange: { ...range },
      zuriSettings: { ...settings },
    })
    setSavedFlash(true)
  }

  function handleClearHistory() {
    clearZuriHistory()
    setConfirmClear(false)
    setSavedFlash(true)
  }

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 px-5 pb-24 pt-2">
        <section aria-label="Sizes" className="rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Sizes</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {Object.keys(sizeLabels).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() =>
                  setSizes((prev) => ({ ...prev, [key]: cycleSize(key, prev[key]) }))
                }
                aria-label={`Change ${sizeLabels[key]} size`}
                className="inline-flex h-10 items-center gap-2 rounded-pill border border-line bg-white px-4 text-small font-medium text-ink-900 transition-all duration-200 ease-smooth active:scale-[0.98]"
              >
                <span className="text-ink-500">{sizeLabels[key]}</span>
                <span className="font-semibold">{sizes[key]}</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-label="Measurements" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Measurements</h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {['bust', 'waist', 'hips'].map((key) => (
              <Input
                key={key}
                label={key.charAt(0).toUpperCase() + key.slice(1)}
                type="number"
                inputMode="numeric"
                value={formMeasurements[key]}
                onChange={(event) =>
                  setFormMeasurements((prev) => ({ ...prev, [key]: event.target.value }))
                }
                className="[&_input]:h-12 [&_input]:px-3 [&_input]:text-small"
              />
            ))}
          </div>
          <p className="mt-2 text-caption text-ink-500">
            Optional. Used only for size advice.
          </p>
        </section>

        <section aria-label="Style tags" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Style tags</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {styleTagOptions.map((tag) => (
              <Chip
                key={tag}
                selected={tags.includes(tag)}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Chip>
            ))}
          </div>
        </section>

        <section aria-label="Favourite colours" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Favourite colours</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {favouriteColours.map((colour) => (
              <Swatch
                key={colour.name}
                colour={colour}
                selected={colours.includes(colour.name)}
                onSelect={() => toggleColour(colour.name)}
              />
            ))}
          </div>
        </section>

        <section aria-label="Budget range" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Budget range</h2>
          <DualRange min={range.min} max={range.max} onChange={setRange} />
        </section>

        <section aria-label="Zuri" className="mt-3 rounded-20 bg-white p-4 shadow-s1">
          <h2 className="text-small font-semibold text-ink-900">Zuri</h2>
          <div className="mt-3 flex flex-col gap-4">
            <Toggle
              id="zuri-orders"
              label="Use my order history"
              checked={settings.useOrderHistory}
              onChange={(value) =>
                setSettings((prev) => ({ ...prev, useOrderHistory: value }))
              }
            />
            <Toggle
              id="zuri-convos"
              label="Save my conversations"
              checked={settings.saveConversations}
              onChange={(value) =>
                setSettings((prev) => ({ ...prev, saveConversations: value }))
              }
            />
            <div className="border-t border-line pt-3">
              <p className="text-caption text-ink-500">
                {zuriConversation.length} message
                {zuriConversation.length === 1 ? '' : 's'} stored
              </p>
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="mt-2 text-small font-semibold text-error"
              >
                Clear Zuri history
              </button>
            </div>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {dirty && (
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-5 pb-4 pt-3 backdrop-blur"
          >
            <Button size="cta" glow className="w-full" onClick={handleSave}>
              Save changes
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {savedFlash && !dirty && (
        <div
          role="status"
          className="pointer-events-none sticky bottom-4 z-20 flex justify-center"
        >
          <span className="rounded-pill bg-ink-900 px-4 py-2 text-caption text-white shadow-s2">
            Changes saved
          </span>
        </div>
      )}

      <BottomSheet
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        title="Clear Zuri history"
      >
        <p className="text-small text-ink-700">
          This removes your saved Zuri conversations on this device. This cannot be
          undone.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button variant="destructive" size="cta" className="w-full" onClick={handleClearHistory}>
            Clear history
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => setConfirmClear(false)}>
            Cancel
          </Button>
        </div>
      </BottomSheet>
    </div>
  )
}
