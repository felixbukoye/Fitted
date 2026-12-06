import { cn } from '../lib/cn'

const steps = [
  { id: 'delivery', label: 'Delivery' },
  { id: 'payment', label: 'Payment' },
  { id: 'review', label: 'Review' },
]

export default function CheckoutSteps({ current }) {
  const currentIndex = steps.findIndex((step) => step.id === current)

  return (
    <nav aria-label="Checkout progress" className="bg-white px-5 pb-4 pt-1">
      <ol className="flex items-start gap-2">
        {steps.map((step, index) => {
          const active = index <= currentIndex
          const currentStep = index === currentIndex
          return (
            <li key={step.id} className="flex min-w-0 flex-1 flex-col gap-2">
              <div
                className="h-1.5 overflow-hidden rounded-pill bg-line"
                aria-hidden="true"
              >
                <div
                  className={cn(
                    'h-full rounded-pill transition-all duration-280 ease-smooth',
                    active ? 'w-full bg-brand-500' : 'w-0',
                  )}
                />
              </div>
              <span
                className={cn(
                  'text-caption',
                  currentStep
                    ? 'font-semibold text-ink-900'
                    : active
                      ? 'font-medium text-ink-700'
                      : 'text-ink-500',
                )}
                aria-current={currentStep ? 'step' : undefined}
              >
                {step.label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
