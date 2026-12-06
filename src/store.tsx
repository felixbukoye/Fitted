import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { productById } from './data/catalog'

export type CartLine = {
  key: string
  productId: string
  size: string
  color: string
  qty: number
}

export type Toast = {
  id: number
  message: string
  actionLabel?: string
  action?: () => void
}

type Store = {
  cart: CartLine[]
  cartCount: number
  subtotal: number
  budget: number
  wishlist: Set<string>
  toast: Toast | null
  addToCart: (productId: string, size: string, color: string, qty?: number) => void
  setQty: (key: string, qty: number) => void
  removeFromCart: (key: string) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
  showToast: (message: string, opts?: { actionLabel?: string; action?: () => void }) => void
  dismissToast: () => void
  bumpCart: number
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([])
  const [wishlist, setWishlist] = useState<Set<string>>(new Set(['tote-tan']))
  const [toast, setToast] = useState<Toast | null>(null)
  const [bumpCart, setBumpCart] = useState(0)
  const toastTimer = useRef<number | undefined>(undefined)
  const toastId = useRef(0)

  const addToCart = useCallback((productId: string, size: string, color: string, qty = 1) => {
    const key = `${productId}|${size}|${color}`
    setCart((prev) => {
      const found = prev.find((l) => l.key === key)
      if (found) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      }
      return [...prev, { key, productId, size, color, qty }]
    })
    setBumpCart((n) => n + 1)
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l)),
    )
  }, [])

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((l) => l.key !== key))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const next = new Set(prev)
      if (next.has(productId)) next.delete(productId)
      else next.add(productId)
      return next
    })
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])

  const showToast = useCallback(
    (message: string, opts?: { actionLabel?: string; action?: () => void }) => {
      window.clearTimeout(toastTimer.current)
      setToast({ id: ++toastId.current, message, ...opts })
      toastTimer.current = window.setTimeout(() => setToast(null), 3200)
    },
    [],
  )

  const cartCount = useMemo(() => cart.reduce((n, l) => n + l.qty, 0), [cart])
  const subtotal = useMemo(
    () => cart.reduce((n, l) => n + productById(l.productId).price * l.qty, 0),
    [cart],
  )

  const value: Store = {
    cart,
    cartCount,
    subtotal,
    budget: 150000,
    wishlist,
    toast,
    addToCart,
    setQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    showToast,
    dismissToast,
    bumpCart,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
