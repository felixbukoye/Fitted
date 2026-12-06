import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  initialWishlist,
  measurements as mockMeasurements,
  orders as mockOrders,
  user as mockUser,
} from '../data/mock'

const StoreContext = createContext(null)

function createInitialState() {
  return {
    user: { ...mockUser, sizes: { ...mockUser.sizes } },
    guest: false,
    cart: [],
    wishlist: [...initialWishlist],
    savedLooks: [],
    currentLook: null,
    zuriConversation: [],
    measurements: { ...mockMeasurements },
    styleTags: [],
    orders: mockOrders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({ ...item })),
    })),
    checkoutChoices: {
      deliveryId: 'standard',
      paymentId: null,
      address: mockUser.address,
    },
  }
}

const StoreProvider = ({ children }) => {
  const [state, setState] = useState(createInitialState)

  const reset = useCallback(() => setState(createInitialState()), [])

  const update = useCallback((patch) => {
    setState((prev) => ({ ...prev, ...patch }))
  }, [])

  const value = useMemo(() => ({ ...state, reset, update }), [state, reset, update])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export default StoreProvider
