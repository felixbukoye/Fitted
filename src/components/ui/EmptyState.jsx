import Button from './Button'
import { cn } from '../../lib/cn'

export default function EmptyState({ icon: Icon, message, actionLabel, onAction, className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-14 text-center', className)}>
      {Icon && (
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
        </span>
      )}
      <p className="max-w-[260px] text-small text-ink-500">{message}</p>
      {actionLabel && (
        <Button variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
