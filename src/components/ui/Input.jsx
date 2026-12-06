import { useId } from 'react'
import { cn } from '../../lib/cn'

export default function Input({ label, error, className, id, ...rest }) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={inputId} className="text-small text-ink-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'h-[52px] w-full rounded-16 border border-line bg-white px-4 text-body text-ink-900 outline-none transition-shadow duration-200 ease-smooth placeholder:text-ink-500 focus:ring-2 focus:ring-brand-500',
          error && 'ring-2 ring-error focus:ring-error',
        )}
        {...rest}
      />
      {error && (
        <p id={errorId} className="text-caption text-error">
          {error}
        </p>
      )}
    </div>
  )
}
