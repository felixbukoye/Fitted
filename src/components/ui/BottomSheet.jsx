import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function BottomSheet({ open, onClose, title, children, className }) {
  const reduceMotion = useReducedMotion()
  const portalRoot = typeof document !== 'undefined' ? document.getElementById('phone-frame') : null

  const sheet = (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="absolute inset-0 z-40 bg-ink-900/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn(
              'absolute inset-x-0 bottom-0 z-50 max-h-[85%] overflow-y-auto rounded-t-28 bg-white px-5 pb-8 pt-3 shadow-s3',
              className,
            )}
            initial={{ y: reduceMotion ? 0 : '100%', opacity: reduceMotion ? 0 : 1 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduceMotion ? 0 : '100%', opacity: reduceMotion ? 0 : 1 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.28, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-pill bg-line" aria-hidden="true" />
            <div className="mb-4 flex items-center justify-between gap-3">
              {title && <h2 className="text-h3 text-ink-900">{title}</h2>}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-ink-900"
              >
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  if (portalRoot) return createPortal(sheet, portalRoot)
  return sheet
}
