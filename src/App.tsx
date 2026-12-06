import { StoreProvider, useStore } from './store'
import { NavProvider, useNav } from './nav'
import { BottomNav } from './components/BottomNav'
import { Home } from './screens/Home'
import { Shop } from './screens/Shop'
import { Zuri } from './screens/Zuri'
import { Wishlist, Profile } from './screens/Wishlist'
import { ProductDetail } from './screens/ProductDetail'
import { Checkout, Confirm, Orders } from './screens/Checkout'

function CurrentScreen() {
  const { tab, stack } = useNav()
  const top = stack[stack.length - 1]

  if (top) {
    switch (top.name) {
      case 'product':
        return <ProductDetail key={top.productId} productId={top.productId} />
      case 'checkout':
        return <Checkout key="checkout" />
      case 'confirm':
        return <Confirm key={top.orderId} orderId={top.orderId} />
      case 'orders':
        return <Orders key="orders" />
      default:
        break
    }
  }

  switch (tab) {
    case 'home':
      return <Home />
    case 'shop':
      return <Shop />
    case 'zuri':
      return <Zuri />
    case 'wishlist':
      return <Wishlist />
    case 'profile':
      return <Profile />
  }
}

function ToastHost() {
  const { toast, dismissToast } = useStore()
  if (!toast) return null
  return (
    <div className="toast" role="status">
      <span>{toast.message}</span>
      {toast.actionLabel && (
        <button
          className="toast__action"
          onClick={() => {
            toast.action?.()
            dismissToast()
          }}
        >
          {toast.actionLabel}
        </button>
      )}
    </div>
  )
}

function Shell() {
  const { stack } = useNav()
  const overlay = stack.length > 0

  return (
    <div className="phone">
      <div className="app">
        <CurrentScreen />
        {!overlay && <BottomNav />}
        <ToastHost />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <NavProvider>
        <Shell />
      </NavProvider>
    </StoreProvider>
  )
}
