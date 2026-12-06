import { deliveryOptions, products, sellers } from '../data/mock'

export const promoCodes = {
  FITTED10: 1000,
}

export const paymentMethods = [
  { id: 'card', label: 'Card' },
  { id: 'bank-transfer', label: 'Bank transfer' },
  { id: 'pay-on-delivery', label: 'Pay on delivery', note: 'Lagos only' },
]

export const bankTransfer = {
  accountName: 'Fitted Stores',
  accountNumber: '0123456789',
}

export const ORDER_ID = 'FT-20481'

export function cartSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0)
}

export function cartCount(cart) {
  return cart.reduce((sum, item) => sum + item.qty, 0)
}

export function discountAmount(promo) {
  return promo?.amount ?? 0
}

export function getDelivery(deliveryId) {
  return deliveryOptions.find((option) => option.id === deliveryId) || deliveryOptions[0]
}

export function deliveryFee(deliveryId) {
  return getDelivery(deliveryId).fee
}

export function orderTotal({ subtotal = 0, fee = 0, discount = 0 } = {}) {
  return Math.max(0, subtotal + fee - discount)
}

export function formatAddress(address) {
  if (!address) return ''
  if (typeof address === 'string') return address
  return `${address.street}, ${address.area}, ${address.city}`
}

export function isLagosAddress(address) {
  if (!address) return false
  const hay = typeof address === 'string' ? address : `${address.area} ${address.city}`
  return /lagos/i.test(hay)
}

export function sellerNameFor(product) {
  if (!product) return ''
  return sellers.find((s) => s.id === product.sellerId)?.name || ''
}

export function productForCart(item) {
  return products.find((p) => p.id === item.productId) || null
}

export function groupCartBySeller(cart) {
  const map = new Map()
  cart.forEach((item, index) => {
    const product = productForCart(item)
    const sellerId = item.sellerId || product?.sellerId || 'other'
    if (!map.has(sellerId)) map.set(sellerId, [])
    map.get(sellerId).push({ item, index, product })
  })
  return [...map.entries()].map(([sellerId, rows]) => ({
    sellerId,
    name: sellers.find((s) => s.id === sellerId)?.name || 'Seller',
    rows,
  }))
}

export function applyPromoCode(code) {
  const normalized = (code || '').trim().toUpperCase()
  const amount = promoCodes[normalized]
  if (!amount) return null
  return { code: normalized, amount }
}

export function paymentLabel(paymentId) {
  return paymentMethods.find((m) => m.id === paymentId)?.label || ''
}

export function cardLast4(cardNumber) {
  const digits = (cardNumber || '').replace(/\D/g, '')
  return digits.slice(-4)
}

export function isFailedCard(cardNumber) {
  return cardLast4(cardNumber) === '0000'
}

export function deliveryEtaLine(deliveryId) {
  if (deliveryId === 'express') return 'Arrives tomorrow'
  return 'Arrives in 2 to 3 days'
}
