import { cn } from '../../lib/cn'

const variants = {
  primary: 'bg-brand-600 text-white active:bg-brand-700',
  secondary: 'bg-white text-ink-900 border border-line',
  dark: 'bg-ink-900 text-white active:opacity-90',
  ghost: 'bg-transparent text-brand-600',
  destructive: 'bg-error text-white active:opacity-90',
}

const sizes = {
  cta: 'h-14 px-6 text-body',
  md: 'h-12 px-6 text-body',
  sm: 'h-10 px-5 text-small',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  glow = false,
  className,
  children,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition-all duration-200 ease-smooth active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40',
        variants[variant],
        sizes[size],
        glow && 'shadow-glow',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
