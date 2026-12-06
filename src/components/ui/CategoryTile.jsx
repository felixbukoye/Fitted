import { cn } from '../../lib/cn'

export default function CategoryTile({ label, image, onClick, className, size = 'md' }) {
  const circle = size === 'lg' ? 'h-20 w-20' : 'h-16 w-16'
  const width = size === 'lg' ? 'w-24' : 'w-16'

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn('flex flex-col items-center gap-2', width, className)}
    >
      <span className={cn('overflow-hidden rounded-full bg-brand-50', circle)}>
        <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
      </span>
      <span className="text-center text-caption text-ink-700">{label}</span>
    </button>
  )
}
