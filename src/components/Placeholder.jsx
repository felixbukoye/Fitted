import { cn } from '../lib/cn'

export default function Placeholder({ screen }) {
  if (screen.chrome === 'header') return null

  return (
    <div className="flex h-full items-center justify-center px-5">
      <p
        className={cn(
          'text-center text-ink-900',
          screen.serif ? 'font-serif text-title' : 'text-h2',
        )}
      >
        {screen.name}
      </p>
    </div>
  )
}
