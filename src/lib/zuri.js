import { products } from '../data/mock'
import { formatMoney } from './format'

const byId = (id) => products.find((p) => p.id === id)

export const occasions = [
  'Wedding guest',
  'Office',
  'Church',
  'Date night',
  'Casual',
  'Gift',
]

export const quickPrompts = [
  'Wedding guest under ₦80,000',
  'Smart casual for my brother',
  'What size am I in the Ankara dress?',
]

export const followUpChips = ['Cheaper', 'More casual', 'Different colours', 'Add a bag']

const weddingItems = () =>
  ['ankara-wrap-midi-dress', 'gold-block-heels', 'beaded-clutch-bag', 'gold-hoop-earrings'].map(byId)

const brotherItems = () =>
  ['cargo-pants', 'oversized-graphic-tee', 'white-leather-sneakers'].map(byId)

function makeLook(id, name, items) {
  return {
    id,
    name,
    items,
    total: items.reduce((sum, item) => sum + item.price, 0),
  }
}

function productReason(id) {
  const reasons = {
    'cargo-pants': 'Easy to dress up or down',
    'denim-jacket': 'Layers well for cooler evenings',
    'canvas-tote-bag': 'Roomy enough for the whole day',
    'silk-head-wrap': 'Finishes the look in seconds',
  }
  return reasons[id] || 'Works with your wardrobe'
}

function isCheaper(message) {
  return /\bcheaper\b|\blower price\b|\bless expensive\b/i.test(message)
}

function isDifferentColours(message) {
  return /different colou?rs|another colou?r|new colou?rs|palette/i.test(message)
}

function isMoreCasual(message) {
  return /more casual|casual/i.test(message) && !/smart casual|brother/i.test(message)
}

function isAddABag(message) {
  return /add a bag|need a bag|bag\b/i.test(message) && !/tote bag|clutch/i.test(message)
}

function isSizeAnkara(message) {
  const text = message.toLowerCase()
  const wantsSize = /\bsize\b|what size|my size/i.test(text)
  const wantsAnkara = /ankara|dress/i.test(text)
  return wantsSize && wantsAnkara
}

function isWeddingBudget(message) {
  const text = message.toLowerCase()
  return /wedding/.test(text) && /(under|budget|80|₦80|80,000|80000)/.test(text)
}

function isBrotherStreetwear(message) {
  const text = message.toLowerCase()
  if (/brother/.test(text)) return true
  return /streetwear/.test(text) && /(under|60|₦60|60,000|60000)/.test(text)
}

function isLoafers(message) {
  return /loafer/i.test(message)
}

function weddingReply() {
  const look = makeLook('wedding-ankara', 'Wedding guest', weddingItems())
  return {
    look,
    blocks: [
      {
        type: 'text',
        text: 'Here is a wedding guest look. Everything is in stock and under your budget.',
      },
      { type: 'look', look },
      {
        type: 'text',
        text: `You have ${formatMoney(8500)} left. The silk head wrap is ${formatMoney(8000)} if you want it.`,
      },
      { type: 'products', products: [byId('silk-head-wrap')] },
      { type: 'chips', options: ['Cheaper', 'Different colours'] },
    ],
  }
}

function brotherReply() {
  const look = makeLook('smart-casual-brother', 'Smart casual', brotherItems())
  return {
    look,
    blocks: [
      {
        type: 'text',
        text: 'Here is a smart casual look for your brother. Everything comes to under ₦60,000.',
      },
      { type: 'look', look },
      { type: 'chips', options: ['Cheaper', 'Different colours'] },
    ],
  }
}

function sizeReply() {
  return {
    blocks: [
      { type: 'size', size: 'UK 12' },
      { type: 'chips', options: ['Different colours'] },
    ],
  }
}

function loafersReply() {
  const picks = ['cargo-pants', 'denim-jacket', 'canvas-tote-bag'].map(byId)
  return {
    blocks: [
      {
        type: 'text',
        text: 'These pieces work well with leather loafers.',
      },
      {
        type: 'products',
        products: picks,
        reasons: Object.fromEntries(picks.map((p) => [p.id, productReason(p.id)])),
      },
      { type: 'chips', options: ['More casual', 'Add a bag'] },
    ],
  }
}

function defaultReply() {
  return {
    blocks: [
      {
        type: 'text',
        text: 'I can help with outfits, sizes and product questions. Tell me the occasion and your budget.',
      },
    ],
  }
}

function cheaperReply(lastLook) {
  if (!lastLook) return defaultReply()
  const items = [...lastLook.items]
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
  if (replacement) items[maxIndex] = replacement
  const look = makeLook(`${lastLook.id}-cheaper`, lastLook.name, items)
  return {
    look,
    blocks: [
      { type: 'text', text: 'Here is a lower priced version of the same look.' },
      { type: 'look', look },
      { type: 'chips', options: ['Different colours', 'Add a bag'] },
    ],
  }
}

function coloursReply(lastLook) {
  const look = lastLook || makeLook('wedding-ankara', 'Wedding guest', weddingItems())
  return {
    look,
    blocks: [
      { type: 'text', text: 'Same pieces, new colours.' },
      { type: 'look', look },
      { type: 'chips', options: ['Cheaper', 'Add a bag'] },
    ],
  }
}

function moreCasualReply() {
  const picks = ['oversized-graphic-tee', 'cargo-pants', 'denim-jacket'].map(byId)
  return {
    blocks: [
      { type: 'text', text: 'Here are more casual pieces to relax the look.' },
      {
        type: 'products',
        products: picks,
        reasons: Object.fromEntries(picks.map((p) => [p.id, productReason(p.id)])),
      },
      { type: 'chips', options: ['Cheaper', 'Add a bag'] },
    ],
  }
}

function addABagReply() {
  const bag = byId('canvas-tote-bag')
  return {
    blocks: [
      { type: 'text', text: 'A tote finishes the outfit without stretching the budget.' },
      { type: 'products', products: [bag], reasons: { [bag.id]: productReason(bag.id) } },
      { type: 'chips', options: ['Cheaper', 'Different colours'] },
    ],
  }
}

export function matchZuriReply(message, { lastLook } = {}) {
  const text = message.trim()
  if (isCheaper(text)) return cheaperReply(lastLook)
  if (isDifferentColours(text)) return coloursReply(lastLook)
  if (isAddABag(text)) return addABagReply()
  if (isMoreCasual(text)) return moreCasualReply()
  if (isSizeAnkara(text)) return sizeReply()
  if (isWeddingBudget(text)) return weddingReply()
  if (isBrotherStreetwear(text)) return brotherReply()
  if (isLoafers(text)) return loafersReply()
  return defaultReply()
}

export function productContextReply(product) {
  const related = products
    .filter((p) => p.id !== product.id)
    .map((p) => ({
      p,
      score:
        p.categories.filter((c) => product.categories.includes(c)).length * 2 +
        p.occasions.filter((o) => product.occasions.includes(o)).length,
    }))
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating)
    .slice(0, 3)
    .map((x) => x.p)

  return {
    blocks: [
      { type: 'text', text: 'Here is what goes with this.' },
      { type: 'products', products: related },
      { type: 'chips', options: ['Cheaper', 'Different colours'] },
    ],
  }
}

export function buildOutfitMessage(occasion, budget) {
  return `${occasion} under ${formatMoney(budget)}`
}
