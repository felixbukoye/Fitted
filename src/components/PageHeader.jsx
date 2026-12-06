import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { cn } from '../lib/cn'

export default function PageHeader({ title, onBack, right, className }) {
  const navigate = useNavigate()

  return (
    <header
      className={cn(
        'relative z-10 flex h-16 shrink-0 items-center justify-between gap-3 bg-white px-5',
        className,
      )}
    >
      <button
        type="button"
        onClick={onBack ?? (() => navigate(-1))}
        aria-label="Go back"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
      >
        <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <h1 className="pointer-events-none absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate text-h3 text-ink-900">
        {title}
      </h1>
      <div className="flex shrink-0 items-center gap-2">{right}</div>
    </header>
  )
}
