import { Heart, House, Sparkles, Store, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../lib/cn'

const items = [
  { to: '/', label: 'Home', Icon: House, end: true },
  { to: '/shop', label: 'Shop', Icon: Store },
  { to: '/zuri', label: 'Zuri', Icon: Sparkles, raised: true },
  { to: '/wishlist', label: 'Wishlist', Icon: Heart },
  { to: '/profile', label: 'Profile', Icon: User },
]

export default function BottomNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="relative z-30 shrink-0 rounded-t-24 bg-white shadow-s3"
      style={{
        height: 'calc(72px + env(safe-area-inset-bottom))',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <ul className="flex h-[72px] items-stretch justify-between px-2">
        {items.map(({ to, label, Icon, end, raised }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'relative flex h-full flex-col items-center justify-center gap-1',
                  raised && 'justify-end pb-2',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {raised ? (
                    <span
                      className="absolute -top-4 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-brand-500 text-white shadow-s2"
                      aria-hidden="true"
                    >
                      <Icon size={24} strokeWidth={1.75} />
                    </span>
                  ) : (
                    <Icon
                      size={24}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className={cn(
                        'transition-colors duration-200 ease-smooth',
                        isActive ? 'text-brand-600' : 'text-ink-400',
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      'text-caption',
                      isActive ? 'font-semibold text-brand-600' : 'text-ink-500',
                    )}
                  >
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
