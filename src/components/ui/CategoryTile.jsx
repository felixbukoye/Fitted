import { cn } from '../../lib/cn'
import AsyncImage from './AsyncImage'

export default function CategoryTile({ label, image, onClick, className, size = 'md' }) {
  const circle = size === 'lg' ? 'h-20 w-20' : 'h-16 w-16'
  const width = size === 'lg' ? 'w-24' : 'w-16'

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn('flex min-h-11 flex-col items-center gap-2', width, className)}
    >
      <span className={cn('relative overflow-hidden rounded-full bg-brand-50', circle)}>
        <AsyncImage
          src={image}
          alt=""
          fill
          skeletonClassName="rounded-full"
          imgClassName="h-full w-full object-cover"
        />
      </span>
      <span className="block w-full truncate whitespace-nowrap text-center text-caption text-ink-700">
        {label}
      </span>
    </button>
  )
}
