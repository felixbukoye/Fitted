import { products, sellers } from '../data/mock'
import { formatMoney } from './format'

const byId = (id) => products.find((p) => p.id === id)

export const DEFAULT_BUDGET = 80000

function seedLook(id, name, budget, itemIds) {
  const items = itemIds.map(byId)
  return {
    id,
    name,
    budget,
    items,
    total: items.reduce((sum, item) => sum + item.price, 0),
  }
}

export const catalogLooks = [
  seedLook('wedding-ankara', 'Wedding guest', 80000, [
    'ankara-wrap-midi-dress',
    'gold-block-heels',
    'beaded-clutch-bag',
    'gold-hoop-earrings',
  ]),
  seedLook('smart-casual-brother', 'Smart casual', 60000, [
    'cargo-pants',
    'oversized-graphic-tee',
    'white-leather-sneakers',
  ]),
]

const reasons = {
  wedding_ankara: {
    'ankara-wrap-midi-dress': 'Sets the print for the whole look',
    'gold-block-heels': 'Lifts the midi hem',
    'beaded-clutch-bag': 'Carries the essentials',
    'gold-hoop-earrings': 'Gold tones echo the heels',
    'silk-head-wrap': 'Finishes the look in seconds',
  },
  smart_casual_brother: {
    'cargo-pants': 'Relaxed fit for the day',
    'oversized-graphic-tee': 'Keeps it easy on top',
    'white-leather-sneakers': 'Clean finish for the street',
  },
}

export function itemReason(look, product) {
  const key = look.id.replace(/-/g, '_')
  return reasons[key]?.[product.id] || 'Works with the rest of the look'
}

export function makeLook(id, name, items, budget = DEFAULT_BUDGET) {
  return {
    id,
    name,
    budget,
    items,
    total: items.reduce((sum, item) => sum + item.price, 0),
  }
}

export function recomputeLook(look) {
  return {
    ...look,
    total: look.items.reduce((sum, item) => sum + item.price, 0),
  }
}

export function findLook(id, looks = [], savedLooks = []) {
  return (
    looks.find((l) => l.id === id) ||
    savedLooks.find((l) => l.id === id) ||
    catalogLooks.find((l) => l.id === id) ||
    null
  )
}

export function sellerLabel(product) {
  return sellers.find((s) => s.id === product.sellerId)?.name || ''
}

const typeNames = {
  Dresses: 'dress',
  Shoes: 'shoes',
  Bags: 'bag',
  Accessories: 'accessories',
  Bottoms: 'bottoms',
  Tops: 'top',
  Jackets: 'jacket',
  'Native wear': 'set',
  Streetwear: 'piece',
}

export function itemTypeName(product) {
  return typeNames[product.categories[0]] || 'item'
}

export function recommendedSize(product, user) {
  const cat = product.categories[0]
  const sizes = user?.sizes || {}
  if (cat === 'Dresses' || cat === 'Native wear') return sizes.dress || null
  if (cat === 'Shoes') return sizes.shoes || null
  if (cat === 'Tops' || cat === 'Jackets' || cat === 'Streetwear') return sizes.top || null
  if (product.sizes.length === 1) return product.sizes[0].label
  return null
}

export function swapAlternatives(look, itemIndex) {
  const current = look.items[itemIndex]
  if (!current) return []
  const inLook = new Set(look.items.map((i) => i.id))
  const cat = current.categories[0]
  const sameCat = products.filter(
    (p) => p.id !== current.id && !inLook.has(p.id) && p.categories.includes(cat),
  )
  const fill = products.filter(
    (p) => p.id !== current.id && !inLook.has(p.id) && !sameCat.includes(p),
  )
  return [...sameCat, ...fill].slice(0, 3)
}

export function formatDelta(amount) {
  if (amount === 0) return formatMoney(0)
  if (amount < 0) return `-${formatMoney(Math.abs(amount))}`
  return `+${formatMoney(amount)}`
}

export function cheaperLook(look) {
  const items = [...look.items]
  let maxIndex = 0
  items.forEach((item, i) => {
    if (item.price > items[maxIndex].price) maxIndex = i
  })
  const removed = items[maxIndex]
  const inLook = new Set(items.map((i) => i.id))
  const candidates = products
    .filter((p) => !inLook.has(p.id) && p.price < removed.price)
    .sort((a, b) => b.price - a.price)
  const replacement = candidates[0]
  if (!replacement) return null
  items[maxIndex] = replacement
  return recomputeLook({ ...look, items, id: `${look.id}-cheaper` })
}

export function lookTotal(look) {
  return look.items.reduce((sum, item) => sum + (item.price ?? 0), 0)
}
