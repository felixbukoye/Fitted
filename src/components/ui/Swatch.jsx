import { cn } from '../../lib/cn'

export default function Swatch({ colour, selected = false, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={colour.name}
      className={cn(
        'h-9 w-9 rounded-full border border-ink-400/30 transition-all duration-200 ease-smooth',
        selected && 'border-brand-500 ring-2 ring-brand-500 ring-offset-[3px] ring-offset-white',
      )}
      style={{ backgroundColor: colour.hex }}
    />
  )
}
