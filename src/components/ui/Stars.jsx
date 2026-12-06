import { Star } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function Stars({ value, size = 14, className }) {
  const rounded = Math.round(value)
  return (
    <span
      className={cn('inline-flex items-center gap-0.5', className)}
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.75}
          aria-hidden="true"
          className={i <= rounded ? 'fill-brand-500 text-brand-500' : 'text-ink-400'}
        />
      ))}
    </span>
  )
}
