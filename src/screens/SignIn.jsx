import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Toast from '../components/ui/Toast'
import { cn } from '../lib/cn'
import { useStore } from '../store/StoreContext'

const OTP_LENGTH = 6
const RESEND_SECONDS = 30
const WRONG_CODE = '000000'

const digitsOnly = (value) => value.replace(/\D/g, '')

function localPhoneFrom(value) {
  let digits = digitsOnly(value)
  if (digits.startsWith('234')) digits = digits.slice(3)
  if (digits.startsWith('0')) digits = digits.slice(1)
  return digits
}

function isValidPhone(value) {
  return /^[789]\d{9}$/.test(localPhoneFrom(value))
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function formatPhoneLocal(local) {
  return `+234 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
}

export default function SignIn() {
  const navigate = useNavigate()
  const { update } = useStore()
  const reduceMotion = useReducedMotion()

  const [step, setStep] = useState('contact')
  const [direction, setDirection] = useState(1)
  const [value, setValue] = useState('')
  const [mode, setMode] = useState('phone')
  const [contactError, setContactError] = useState('')
  const [destination, setDestination] = useState('')
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const [codeDigits, setCodeDigits] = useState(Array(OTP_LENGTH).fill(''))
  const [codeError, setCodeError] = useState('')
  const [shaking, setShaking] = useState(false)
  const [toast, setToast] = useState(null)

  const otpRefs = useRef([])

  useEffect(() => {
    if (step !== 'code' || seconds <= 0) return undefined
    const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [step, seconds])

  useEffect(() => {
    if (step !== 'code') return undefined
    const timer = window.setTimeout(() => otpRefs.current[0]?.focus(), 300)
    return () => window.clearTimeout(timer)
  }, [step])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  function handleValueChange(event) {
    const next = event.target.value
    setContactError('')
    if (next.includes('@')) {
      setMode('email')
      setValue(next)
      return
    }
    if (mode === 'email') {
      if (next === '') {
        setMode('phone')
        setValue('')
      } else {
        setValue(next)
      }
      return
    }
    setValue(digitsOnly(next))
  }

  function handleContinue() {
    const valid = mode === 'email' ? isValidEmail(value) : isValidPhone(value)
    if (!valid) {
      setContactError('Enter a valid phone number or email')
      return
    }
    setContactError('')
    setDestination(
      mode === 'email' ? value.trim() : formatPhoneLocal(localPhoneFrom(value)),
    )
    setCodeDigits(Array(OTP_LENGTH).fill(''))
    setCodeError('')
    setSeconds(RESEND_SECONDS)
    setDirection(1)
    setStep('code')
  }

  function handleGuest() {
    update({ guest: true })
    navigate('/', { replace: true })
  }

  function handleChangeDestination() {
    setCodeError('')
    setDirection(-1)
    setStep('contact')
  }

  function handleResend() {
    setCodeDigits(Array(OTP_LENGTH).fill(''))
    setCodeError('')
    setSeconds(RESEND_SECONDS)
    otpRefs.current[0]?.focus()
  }

  function setOtpAt(index, char) {
    setCodeDigits((prev) => {
      const next = [...prev]
      next[index] = char
      return next
    })
    setCodeError('')
  }

  function handleOtpChange(index, event) {
    const raw = digitsOnly(event.target.value)
    if (raw === '') {
      setOtpAt(index, '')
      return
    }
    const char = raw[0]
    setOtpAt(index, char)
    if (index < OTP_LENGTH - 1) otpRefs.current[index + 1]?.focus()
  }

  function handleOtpKeyDown(index, event) {
    if (event.key === 'Backspace' && codeDigits[index] === '' && index > 0) {
      event.preventDefault()
      setOtpAt(index - 1, '')
      otpRefs.current[index - 1]?.focus()
      return
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      otpRefs.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      event.preventDefault()
      otpRefs.current[index + 1]?.focus()
    }
  }

  function handleOtpPaste(event) {
    event.preventDefault()
    const pasted = digitsOnly(event.clipboardData.getData('text')).slice(0, OTP_LENGTH)
    if (!pasted) return
    const next = Array(OTP_LENGTH).fill('')
    pasted.split('').forEach((char, i) => {
      next[i] = char
    })
    setCodeDigits(next)
    setCodeError('')
    otpRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus()
  }

  function handleVerify() {
    const code = codeDigits.join('')
    if (code.length < OTP_LENGTH) return
    if (code === WRONG_CODE) {
      setCodeError('That code is incorrect. Try again.')
      setShaking(true)
      window.setTimeout(() => setShaking(false), 450)
      return
    }
    update({ guest: false })
    navigate('/', { replace: true })
  }

  const code = codeDigits.join('')
  const slide = reduceMotion ? 0 : 16

  return (
    <div className="flex h-full flex-col bg-surface">
      <div
        className="relative h-[46%] shrink-0 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #FDE3D3 0%, #F8C9AE 100%)' }}
      >
        <img
          src="/img/hero-main.jpg"
          alt="Model wearing an orange blazer"
          className="absolute inset-y-0 right-0 h-full w-[58%] object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #FDE3D3 0%, rgba(253, 227, 211, 0.85) 38%, rgba(253, 227, 211, 0) 68%)',
          }}
        />
        <h1 className="absolute left-5 top-6 font-serif text-display text-ink-900">
          Fitted
        </h1>
      </div>

      <div className="relative -mt-7 flex min-h-0 flex-1 flex-col overflow-y-auto rounded-t-28 bg-white px-5 pb-8 pt-7">
        <AnimatePresence mode="wait" initial={false}>
          {step === 'contact' ? (
            <motion.div
              key="contact"
              className="flex flex-1 flex-col"
              initial={{ opacity: 0, x: direction * slide }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -slide }}
              transition={{ duration: reduceMotion ? 0.15 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <h2 className="font-serif text-title text-ink-900">Welcome to Fitted</h2>
              <p className="mt-2 text-body text-ink-700">
                Sign in with your phone number or email.
              </p>

              <div className="mt-6">
                <div
                  className={cn(
                    'flex h-[52px] items-center gap-2 rounded-16 border bg-white px-3 transition-shadow duration-200 ease-smooth focus-within:ring-2 focus-within:ring-brand-500',
                    contactError ? 'border-error ring-2 ring-error' : 'border-line',
                  )}
                >
                  {mode === 'phone' && (
                    <span className="flex h-8 shrink-0 items-center rounded-pill bg-surface px-3 text-small font-medium text-ink-700">
                      +234
                    </span>
                  )}
                  <label htmlFor="signin-contact" className="sr-only">
                    {mode === 'email' ? 'Email' : 'Phone number'}
                  </label>
                  <input
                    id="signin-contact"
                    type={mode === 'email' ? 'email' : 'tel'}
                    inputMode={mode === 'email' ? 'email' : 'tel'}
                    autoComplete={mode === 'email' ? 'email' : 'tel'}
                    value={value}
                    onChange={handleValueChange}
                    placeholder={mode === 'email' ? 'you@example.com' : '801 234 5678'}
                    aria-invalid={contactError ? true : undefined}
                    aria-describedby={contactError ? 'signin-contact-error' : undefined}
                    className="h-full min-w-0 flex-1 bg-transparent text-body text-ink-900 outline-none placeholder:text-ink-500"
                  />
                </div>
                {contactError && (
                  <p
                    id="signin-contact-error"
                    role="alert"
                    className="mt-1.5 text-caption text-error"
                  >
                    {contactError}
                  </p>
                )}
              </div>

              <Button
                size="cta"
                glow
                className="mt-6 w-full"
                onClick={handleContinue}
              >
                Continue
              </Button>
              <Button variant="ghost" size="md" className="mt-3 w-full" onClick={handleGuest}>
                Browse as guest
              </Button>

              <p className="mt-auto pt-6 text-center text-caption text-ink-500">
                By continuing you agree to the{' '}
                <button
                  type="button"
                  onClick={() => setToast({ message: 'Demo only.' })}
                  className="min-h-11 px-1 py-2 text-brand-600 underline underline-offset-2"
                >
                  Terms
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => setToast({ message: 'Demo only.' })}
                  className="min-h-11 px-1 py-2 text-brand-600 underline underline-offset-2"
                >
                  Privacy Policy
                </button>
                .
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="code"
              className="flex flex-1 flex-col"
              initial={{ opacity: 0, x: direction * slide }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -slide }}
              transition={{ duration: reduceMotion ? 0.15 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <h2 className="font-serif text-title text-ink-900">Enter the code</h2>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="min-w-0 truncate text-body text-ink-700">
                  Sent to {destination}
                </p>
                <Button variant="ghost" size="sm" className="shrink-0 px-2" onClick={handleChangeDestination}>
                  Change
                </Button>
              </div>

              <motion.div
                className="mt-6"
                animate={shaking && !reduceMotion ? { x: [0, -7, 7, -5, 5, -3, 3, 0] } : { x: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <div className="flex justify-between gap-3" onPaste={handleOtpPaste}>
                  {codeDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpRefs.current[index] = el
                      }}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      autoComplete={index === 0 ? 'one-time-code' : 'off'}
                      aria-label={`Digit ${index + 1}`}
                      aria-invalid={codeError ? true : undefined}
                      value={digit}
                      onChange={(event) => handleOtpChange(index, event)}
                      onKeyDown={(event) => handleOtpKeyDown(index, event)}
                      onFocus={(event) => event.target.select()}
                      className={cn(
                        'h-14 w-12 rounded-16 border bg-white text-center text-price tabular-nums text-ink-900 outline-none transition-shadow duration-200 ease-smooth focus:ring-2 focus:ring-brand-500',
                        codeError ? 'border-error' : 'border-line',
                      )}
                    />
                  ))}
                </div>
                {codeError && (
                  <p role="alert" className="mt-2 text-caption text-error">
                    {codeError}
                  </p>
                )}
              </motion.div>

              <div className="mt-4 min-h-5">
                {seconds > 0 ? (
                  <p className="text-caption tabular-nums text-ink-500">
                    Resend in {seconds}s
                  </p>
                ) : (
                  <Button variant="ghost" size="sm" className="-ml-3 px-3" onClick={handleResend}>
                    Resend code
                  </Button>
                )}
              </div>

              <Button
                size="cta"
                glow
                className="mt-6 w-full"
                disabled={code.length < OTP_LENGTH}
                onClick={handleVerify}
              >
                Verify
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Toast open={Boolean(toast)} message={toast?.message} />
    </div>
  )
}
