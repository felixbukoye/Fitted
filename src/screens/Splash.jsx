import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const SPLASH_MS = 1600

export default function Splash({ onContinue }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setTimeout(() => onContinue?.(), SPLASH_MS)
    return () => window.clearTimeout(timer)
  }, [onContinue])

  return (
    <button
      type="button"
      onClick={() => onContinue?.()}
      aria-label="Continue to home"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-brand-600 text-white"
      style={{ minHeight: '100dvh' }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(253, 227, 213, 0.22) 0%, rgba(204, 67, 8, 0) 55%)',
        }}
      />
      <motion.div
        className="relative flex flex-col items-center gap-3 px-8 text-center"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm"
        >
          <span className="font-serif text-title font-semibold text-white">F</span>
        </span>
        <h1 className="font-serif text-display text-white">Fitted</h1>
        <p className="text-body text-white/85">Dress for the moment</p>
      </motion.div>
      <motion.span
        aria-hidden="true"
        className="absolute bottom-10 h-1 w-16 overflow-hidden rounded-pill bg-white/25"
        initial={reduceMotion ? false : { scaleX: 0.35, opacity: 0.6 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.4, ease: 'easeInOut' }}
        style={{ transformOrigin: 'left center' }}
      >
        <span className="block h-full w-full rounded-pill bg-white/90" />
      </motion.span>
    </button>
  )
}
