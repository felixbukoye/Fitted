import { cn } from '../lib/cn'

export default function Placeholder({ screen }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-5 py-10">
      <p
        className={cn(
          'text-center text-ink-900',
          screen.serif || screen.chrome === 'none' || screen.chrome === 'frame'
            ? 'font-serif text-title'
            : 'text-h2',
        )}
      >
        {screen.name}
      </p>
      <p className="text-center text-small text-ink-500">Coming soon</p>
    </div>
  )
}
