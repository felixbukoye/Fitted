import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function Toast({ open, message, actionLabel, onAction }) {
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          aria-live="polite"
          className="pointer-events-auto absolute bottom-20 left-1/2 z-50 flex max-w-[calc(100%-40px)] -translate-x-1/2 items-center gap-4 rounded-16 bg-ink-900 px-4 py-3 shadow-s2"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span className="text-small text-white">{message}</span>
          {actionLabel && (
            <button
              type="button"
              onClick={onAction}
              className="shrink-0 text-small font-semibold text-brand-200"
            >
              {actionLabel}
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
