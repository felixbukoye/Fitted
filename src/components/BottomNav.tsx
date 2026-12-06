import { Heart, House, Sparkles, Store, User } from 'lucide-react'
import { useNav } from '../nav'
import type { Tab } from '../nav'

const items: { id: Tab; label: string; icon: typeof House }[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'shop', label: 'Shop', icon: Store },
  { id: 'zuri', label: 'Zuri', icon: Sparkles },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
]

export function BottomNav() {
  const { tab, goTab } = useNav()

  return (
    <nav className="bottom-nav" aria-label="Main">
      {items.map(({ id, label, icon: Icon }) => {
        if (id === 'zuri') {
          return (
            <button
              key={id}
              className={`nav-item nav-item--zuri${tab === id ? ' is-active' : ''}`}
              onClick={() => goTab(id)}
              aria-current={tab === id ? 'page' : undefined}
            >
              <span className="zuri-fab" aria-hidden="true">
                <Sparkles size={24} strokeWidth={1.75} />
              </span>
              <span className="nav-item__label">{label}</span>
              <span className="sr-only">Zuri, your AI stylist</span>
            </button>
          )
        }
        return (
          <button
            key={id}
            className={`nav-item${tab === id ? ' is-active' : ''}`}
            onClick={() => goTab(id)}
            aria-current={tab === id ? 'page' : undefined}
          >
            <Icon size={24} strokeWidth={1.75} />
            <span className="nav-item__label">{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
