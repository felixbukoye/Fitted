import { cn } from '../../lib/cn'

export default function CategoryTile({ label, image, onClick, className }) {
  return (
    <button type="button" onClick={onClick} className={cn('flex w-16 flex-col items-center gap-2', className)}>
      <span className="h-16 w-16 overflow-hidden rounded-full bg-brand-50">
        <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
      </span>
      <span className="text-center text-caption text-ink-700">{label}</span>
    </button>
  )
}
