import { createContext, useCallback, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export type Tab = 'home' | 'shop' | 'zuri' | 'wishlist' | 'profile'

export type Route =
  | { name: 'tab'; tab: Tab }
  | { name: 'product'; productId: string }
  | { name: 'checkout' }
  | { name: 'confirm'; orderId: string }
  | { name: 'orders' }

type NavState = {
  tab: Tab
  stack: Route[]
  goTab: (tab: Tab) => void
  push: (route: Route) => void
  pop: () => void
  popTo: (depth: number) => void
}

const NavContext = createContext<NavState | null>(null)

export function NavProvider({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<Tab>('home')
  const [stack, setStack] = useState<Route[]>([])

  const goTab = useCallback((next: Tab) => {
    setStack([])
    setTab(next)
  }, [])

  const push = useCallback((route: Route) => setStack((s) => [...s, route]), [])
  const pop = useCallback(() => setStack((s) => s.slice(0, -1)), [])
  const popTo = useCallback((depth: number) => setStack((s) => s.slice(0, depth)), [])

  return (
    <NavContext.Provider value={{ tab, stack, goTab, push, pop, popTo }}>
      {children}
    </NavContext.Provider>
  )
}

export function useNav() {
  const ctx = useContext(NavContext)
  if (!ctx) throw new Error('useNav must be used inside NavProvider')
  return ctx
}
