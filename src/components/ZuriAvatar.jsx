import { Sparkles } from 'lucide-react'
import { cn } from '../lib/cn'

const sizes = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-16 w-16',
}

const icons = {
  sm: 12,
  md: 16,
  lg: 28,
}

export default function ZuriAvatar({ size = 'lg', className }) {
  const variant = size === 'lg' ? 'lg' : size === 'md' ? 'md' : 'sm'

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full text-white',
        sizes[variant],
        className,
      )}
      style={{ background: 'linear-gradient(135deg, #F26B1D 0%, #CC4308 100%)' }}
    >
      <Sparkles size={icons[variant]} strokeWidth={2} />
    </span>
  )
}
