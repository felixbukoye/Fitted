import { useState } from 'react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Toggle from '../components/ui/Toggle'
import BottomSheet from '../components/ui/BottomSheet'
import { measurements, sizeChart, sizeFromMeasurements } from '../data/mock'
import { useStore } from '../store/StoreContext'
import { cn } from '../lib/cn'

export default function SizeGuide({ open, onClose, onSelectSize }) {
  const { update } = useStore()
  const [tab, setTab] = useState('find')
  const [bust, setBust] = useState(String(measurements.bust))
  const [waist, setWaist] = useState(String(measurements.waist))
  const [hips, setHips] = useState(String(measurements.hips))
  const [result, setResult] = useState(null)
  const [saveMeasurements, setSaveMeasurements] = useState(true)

  function handleGet() {
    const b = Number(bust)
    const w = Number(waist)
    const h = Number(hips)
    if (!b || !w || !h) return
    const row = sizeFromMeasurements(b, w, h)
    setResult(row)
    if (saveMeasurements) {
      update({ measurements: { bust: b, waist: w, hips: h, unit: 'cm' } })
    }
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Find your size">
      <div className="flex flex-col gap-5 pb-2">
        <div
          role="tablist"
          aria-label="Size guide"
          className="flex rounded-pill bg-surface p-1"
        >
          {[
            { id: 'find', label: 'Find my size' },
            { id: 'chart', label: 'Size chart' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                'flex-1 rounded-pill py-2.5 text-small font-semibold transition-colors duration-200 ease-smooth',
                tab === item.id ? 'bg-white text-ink-900 shadow-s1' : 'text-ink-500',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'find' ? (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-3">
              <Input
                label="Bust"
                type="number"
                inputMode="decimal"
                value={bust}
                onChange={(event) => setBust(event.target.value)}
              />
              <Input
                label="Waist"
                type="number"
                inputMode="decimal"
                value={waist}
                onChange={(event) => setWaist(event.target.value)}
              />
              <Input
                label="Hips"
                type="number"
                inputMode="decimal"
                value={hips}
                onChange={(event) => setHips(event.target.value)}
              />
            </div>
            <p className="-mt-2 text-caption text-ink-500">Measurements in cm</p>

            <Button size="md" className="w-full" onClick={handleGet}>
              Get my size
            </Button>

            {result && (
              <div className="rounded-20 bg-surface p-4">
                <p className="text-h3 text-ink-900">Size {result.size}</p>
                <p className="mt-1 text-small text-ink-700">
                  True to size. The bust fits slightly close, so size up if you are between sizes.
                </p>
                <Button
                  size="md"
                  className="mt-4 w-full"
                  onClick={() => onSelectSize(result.size)}
                >
                  Use size {result.size.replace('UK ', '')}
                </Button>
              </div>
            )}

            <Toggle
              id="save-measurements"
              label="Save my measurements"
              checked={saveMeasurements}
              onChange={setSaveMeasurements}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-small">
              <thead>
                <tr className="border-b border-line text-left text-caption text-ink-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Size</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Bust</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Waist</th>
                  <th scope="col" className="py-2 font-medium">Hips</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((row) => (
                  <tr key={row.size} className="border-b border-line last:border-0">
                    <th scope="row" className="py-3 pr-3 text-left font-medium text-ink-900">
                      {row.size}
                    </th>
                    <td className="py-3 pr-3 tabular-nums text-ink-700">{row.bust} cm</td>
                    <td className="py-3 pr-3 tabular-nums text-ink-700">{row.waist} cm</td>
                    <td className="py-3 tabular-nums text-ink-700">{row.hips} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </BottomSheet>
  )
}
