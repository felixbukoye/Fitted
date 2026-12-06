import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import CartButton from '../components/CartButton'
import Toast from '../components/ui/Toast'
import { useStore } from '../store/StoreContext'
import { cn } from '../lib/cn'

const groups = [
  {
    id: 'orders',
    label: 'Orders',
    to: '/orders',
  },
  {
    id: 'looks',
    label: 'Saved looks',
    to: '/looks',
  },
  {
    id: 'addresses',
    label: 'Addresses',
    demo: true,
  },
  {
    id: 'payment',
    label: 'Payment methods',
    demo: true,
  },
  {
    id: 'style',
    label: 'Style profile',
    to: '/profile/style',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    demo: true,
  },
  {
    id: 'help',
    label: 'Help',
    demo: true,
  },
]

function ChevronRow({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors duration-200 ease-smooth active:bg-surface"
    >
      <span className="text-small font-medium text-ink-900">{label}</span>
      <ChevronRight
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
        className="shrink-0 text-ink-400"
      />
    </button>
  )
}

export default function Profile() {
  const navigate = useNavigate()
  const { user, reset } = useStore()
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  function handleRow(item) {
    if (item.demo) {
      setToast({ message: 'Demo only.' })
      return
    }
    if (item.to) navigate(item.to)
  }

  function handleLogout() {
    reset()
    navigate('/sign-in', { replace: true })
  }

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader title="Profile" right={<CartButton />} />

      <div className="flex-1 px-5 pb-6 pt-2">
        <section
          aria-label="Account"
          className="flex items-center gap-4 rounded-24 bg-white p-4 shadow-s1"
        >
          <span
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-h3 font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #F26B1D 0%, #CC4308 100%)' }}
          >
            {user.name
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-h3 text-ink-900">{user.name}</p>
            <p className="mt-0.5 truncate text-small text-ink-500">{user.phone}</p>
          </div>
        </section>

        <nav aria-label="Account links" className="mt-4 overflow-hidden rounded-24 bg-white shadow-s1">
          <ul className="flex flex-col divide-y divide-line">
            {groups.map((item, index) => (
              <li key={item.id} className={cn(index === groups.length - 1 && 'pb-1')}>
                <ChevronRow label={item.label} onClick={() => handleRow(item)} />
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-6 w-full py-3 text-center text-small font-semibold text-error"
        >
          Log out
        </button>
      </div>

      <Toast open={Boolean(toast)} message={toast?.message} />
    </div>
  )
}
