const header = 'header'
const nav = 'nav'
const none = 'none'
const frame = 'frame'

export const screens = [
  { id: 'S1', path: '/sign-in', name: 'Sign in', chrome: frame },
  { id: 'S2', path: '/', name: 'Home', chrome: nav },
  { id: 'S3', path: '/shop', name: 'Shop', chrome: nav, serif: true },
  { id: 'S4', path: '/search', name: 'Search', chrome: none },
  { id: 'S27', path: '/categories', name: 'Categories', chrome: header },
  { id: 'S5', path: '/products', name: 'Products', chrome: header },
  { id: 'S7', path: '/product/:id', name: 'Product', chrome: frame },
  { id: 'S9', path: '/product/:id/reviews', name: 'Reviews', chrome: header },
  { id: 'S10', path: '/seller/:id', name: 'Seller', chrome: header },
  { id: 'S11', path: '/zuri', name: 'Zuri', chrome: nav, serif: true },
  { id: 'S12', path: '/zuri/chat', name: 'Chat', chrome: frame },
  { id: 'S13', path: '/look/:id', name: 'Look', chrome: frame },
  { id: 'S15', path: '/looks', name: 'Saved looks', chrome: header },
  { id: 'S16', path: '/cart', name: 'Cart', chrome: frame },
  { id: 'S17', path: '/checkout/delivery', name: 'Delivery', chrome: header },
  { id: 'S18', path: '/checkout/payment', name: 'Payment', chrome: header },
  { id: 'S19', path: '/checkout/review', name: 'Review', chrome: header },
  { id: 'S20', path: '/checkout/done', name: 'Order confirmed', chrome: none },
  { id: 'S21', path: '/orders', name: 'Orders', chrome: header },
  { id: 'S22', path: '/orders/:id', name: 'Order', chrome: frame },
  { id: 'S23', path: '/orders/:id/return', name: 'Return', chrome: header },
  { id: 'S24', path: '/wishlist', name: 'Wishlist', chrome: nav },
  { id: 'S25', path: '/profile', name: 'Profile', chrome: nav },
  { id: 'S26', path: '/profile/style', name: 'Style profile', chrome: header },
]

export const sheets = [
  { id: 'S6', name: 'Filters' },
  { id: 'S8', name: 'Size guide' },
  { id: 'S14', name: 'Swap item' },
]
