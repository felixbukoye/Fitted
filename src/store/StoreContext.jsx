import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  initialStyleTags,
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
    looks: [],
    currentLook: null,
    zuriConversation: [],
    measurements: { ...mockMeasurements },
    styleTags: [...initialStyleTags],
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

  const toggleWishlist = useCallback((productId) => {
    setState((prev) => ({
      ...prev,
      wishlist: prev.wishlist.includes(productId)
        ? prev.wishlist.filter((id) => id !== productId)
        : [...prev.wishlist, productId],
    }))
  }, [])

  const addToCart = useCallback((product, size, colour) => {
    setState((prev) => {
      const existing = prev.cart.find(
        (item) =>
          item.productId === product.id &&
          item.size === size &&
          item.colour === colour,
      )
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((item) =>
            item === existing ? { ...item, qty: item.qty + 1 } : item,
          ),
        }
      }
      return {
        ...prev,
        cart: [
          ...prev.cart,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            colour,
            qty: 1,
          },
        ],
      }
    })
  }, [])

  const value = useMemo(
    () => ({ ...state, reset, update, toggleWishlist, addToCart }),
    [state, reset, update, toggleWishlist, addToCart],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export default StoreProvider
