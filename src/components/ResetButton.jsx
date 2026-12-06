import { RotateCcw } from 'lucide-react'
import { useStore } from '../store/StoreContext'

export default function ResetButton() {
  const { reset } = useStore()

  return (
    <button
      type="button"
      onClick={reset}
      className="fixed bottom-4 left-4 z-50 hidden items-center gap-2 rounded-pill border border-line bg-white px-4 py-2.5 text-small font-medium text-ink-700 shadow-s1 transition-all duration-200 ease-smooth hover:text-ink-900 active:scale-[0.98] sm:inline-flex"
    >
      <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
      Reset demo
    </button>
  )
}
