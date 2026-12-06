import { cn } from '../../lib/cn'

export default function Skeleton({ className }) {
  return (
    <div className={cn('relative overflow-hidden rounded-16 bg-tile', className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-shimmer"
        style={{
          background:
            'linear-gradient(100deg, transparent 30%, rgba(255, 255, 255, 0.65) 50%, transparent 70%)',
        }}
      />
    </div>
  )
}
