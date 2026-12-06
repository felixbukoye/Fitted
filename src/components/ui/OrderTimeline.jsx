import { cn } from '../../lib/cn'

export default function OrderTimeline({ steps }) {
  return (
    <ol className="flex flex-col" aria-label="Order progress">
      {steps.map((step, i) => {
        const done = step.state === 'done'
        const current = step.state === 'current'
        const last = i === steps.length - 1

        return (
          <li key={step.label} className="relative flex gap-3 pb-6 last:pb-0">
            {!last && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-[7px] top-4 h-[calc(100%-16px)] w-0.5',
                  done ? 'bg-brand-500' : 'bg-line',
                )}
              />
            )}
            <span aria-hidden="true" className="relative mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
              {current && (
                <span className="absolute inset-0 rounded-full border-2 border-brand-500 animate-pulse-ring" />
              )}
              <span
                className={cn(
                  'h-4 w-4 rounded-full',
                  done || current ? 'bg-brand-500' : 'border-2 border-line bg-white',
                )}
              />
            </span>
            <div className="min-w-0">
              <p
                className={cn(
                  'text-small font-medium',
                  done || current ? 'text-ink-900' : 'text-ink-500',
                )}
              >
                {step.label}
              </p>
              {step.meta && <p className="mt-0.5 text-caption text-ink-500">{step.meta}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
