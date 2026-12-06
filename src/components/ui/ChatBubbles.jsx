import { Sparkles } from 'lucide-react'
import { cn } from '../../lib/cn'

const avatar = (
  <span
    aria-hidden="true"
    className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
    style={{ background: 'linear-gradient(135deg, #F26B1D 0%, #CC4308 100%)' }}
  >
    <Sparkles size={12} strokeWidth={2} />
  </span>
)

export function UserBubble({ children }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-[20px] rounded-br-[6px] bg-ink-900 px-4 py-3 text-body text-white">
        {children}
      </div>
    </div>
  )
}

export function ZuriBubble({ children }) {
  return (
    <div className="flex items-start gap-2">
      {avatar}
      <div className="max-w-[80%] rounded-[20px] rounded-bl-[6px] bg-white px-4 py-3 text-body text-ink-900 shadow-s1">
        {children}
      </div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-2" aria-label="Zuri is typing" role="status">
      {avatar}
      <div className="flex max-w-[80%] items-center gap-1.5 rounded-[20px] rounded-bl-[6px] bg-white px-4 py-4 shadow-s1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn('h-2 w-2 rounded-full bg-ink-400', 'animate-typing')}
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
