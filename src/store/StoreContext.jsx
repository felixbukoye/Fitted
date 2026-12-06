import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  initialStyleTags,
  initialWishlist,
  measurements as mockMeasurements,
  orders as mockOrders,
  products,
  user as mockUser,
} from '../data/mock'
import { applyPromoCode } from '../lib/checkout'

const StoreContext = createContext(null)

function seedCart() {
  const dress = products.find((p) => p.id === 'ankara-wrap-midi-dress')
  const heels = products.find((p) => p.id === 'gold-block-heels')
  if (!dress || !heels) return []
  return [
    {
      productId: dress.id,
      name: dress.name,
      price: dress.price,
      image: dress.image,
      size: 'UK 12',
      colour: 'Indigo',
      qty: 1,
      sellerId: dress.sellerId,
    },
    {
      productId: heels.id,
      name: heels.name,
      price: heels.price,
      image: heels.image,
      size: 'EU 39',
      colour: 'Gold',
      qty: 1,
      sellerId: heels.sellerId,
    },
  ]
}

function createInitialState() {
  return {
    user: { ...mockUser, sizes: { ...mockUser.sizes } },
    guest: false,
    cart: seedCart(),
    promo: null,
    wishlist: [...initialWishlist],
    savedLooks: [],
    looks: [],
    currentLook: null,
    zuriConversation: [],
    measurements: { ...mockMeasurements },
    styleTags: [...initialStyleTags],
    favouriteColours: ['Gold', 'Indigo'],
    budgetRange: { min: 10000, max: 150000 },
    zuriSettings: {
      useOrderHistory: true,
      saveConversations: true,
    },
    orders: mockOrders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({ ...item })),
    })),
    lastOrderId: null,
    addresses: [
      {
        id: 'addr-1',
        name: 'Felix Adekunle',
        phone: '+234 801 234 5678',
        street: '14 Adeola Odeku Street',
        area: 'Victoria Island',
        city: 'Lagos',
      },
    ],
    checkoutChoices: {
      deliveryId: 'standard',
      paymentId: null,
      addressId: 'addr-1',
      cardNumber: '',
      saveCard: false,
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
            sellerId: product.sellerId,
            size,
            colour,
            qty: 1,
          },
        ],
      }
    })
  }, [])

  const setCartQty = useCallback((index, qty) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((item, i) =>
        i === index
          ? { ...item, qty: Math.max(1, Math.min(99, qty)) }
          : item,
      ),
    }))
  }, [])

  const removeCartItem = useCallback((index) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((_, i) => i !== index),
    }))
  }, [])

  const moveToWishlist = useCallback((index) => {
    setState((prev) => {
      const item = prev.cart[index]
      if (!item) return prev
      return {
        ...prev,
        cart: prev.cart.filter((_, i) => i !== index),
        wishlist: prev.wishlist.includes(item.productId)
          ? prev.wishlist
          : [...prev.wishlist, item.productId],
      }
    })
  }, [])

  const applyPromo = useCallback((code) => {
    const promo = applyPromoCode(code)
    setState((prev) => ({ ...prev, promo }))
    return promo
  }, [])

  const clearPromo = useCallback(() => {
    setState((prev) => ({ ...prev, promo: null }))
  }, [])

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [], promo: null }))
  }, [])

  const addAddress = useCallback((address) => {
    setState((prev) => {
      const id = `addr-${Date.now()}`
      const next = { ...address, id }
      return {
        ...prev,
        addresses: [...prev.addresses, next],
        checkoutChoices: { ...prev.checkoutChoices, addressId: id },
      }
    })
  }, [])

  const setCheckout = useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      checkoutChoices: { ...prev.checkoutChoices, ...patch },
    }))
  }, [])

  const placeOrder = useCallback((order) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.some((o) => o.id === order.id)
        ? prev.orders.map((o) => (o.id === order.id ? order : o))
        : [order, ...prev.orders],
      cart: [],
      promo: null,
      lastOrderId: order.id,
    }))
  }, [])

  const clearZuriHistory = useCallback(() => {
    setState((prev) => ({ ...prev, zuriConversation: [] }))
  }, [])

  const updateOrderStatus = useCallback((orderId, status) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((order) => {
        if (order.id !== orderId) return order
        const next = { ...order, status }
        if (status === 'delivered' && !order.deliveredOn) {
          next.deliveredOn = new Date().toISOString().slice(0, 10)
        }
        return next
      }),
    }))
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      reset,
      update,
      toggleWishlist,
      addToCart,
      setCartQty,
      removeCartItem,
      moveToWishlist,
      applyPromo,
      clearPromo,
      clearCart,
      addAddress,
      setCheckout,
      placeOrder,
      updateOrderStatus,
      clearZuriHistory,
    }),
    [
      state,
      reset,
      update,
      toggleWishlist,
      addToCart,
      setCartQty,
      removeCartItem,
      moveToWishlist,
      applyPromo,
      clearPromo,
      clearCart,
      addAddress,
      setCheckout,
      placeOrder,
      updateOrderStatus,
      clearZuriHistory,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export default StoreProvider
