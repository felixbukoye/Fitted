import { products } from '../data/mock'
import { formatMoney } from './format'

const byId = (id) => products.find((p) => p.id === id)

export const occasions = [
  'Wedding guest',
  'Office',
  'Church',
  'Date night',
  'Casual',
  'Party',
  'Travel',
  'Gift',
]

export const quickPrompts = [
  'Wedding guest under ₦80,000',
  'Smart casual for my brother',
  'What size am I in the Ankara dress?',
]

export const followUpChips = ['Cheaper', 'More casual', 'Different colours', 'Add a bag']

export const BUDGET_MIN = 10000
export const BUDGET_MAX = 1000000
export const BUDGET_STEP = 5000

// Occasion guidance researched for Nigerian dress culture (2026)
const occasionTips = {
  wedding:
    'For Nigerian weddings: lace, Ankara, or aso oke with gele for women; agbada, kaftan, or senator with cap for men. Avoid white (bride only) and match the colour of the day if given. Block heels beat stilettos for long owambe days.',
  office:
    'For Lagos and Abuja offices: tailored dresses, blouses with trousers, or pencil skirts for women; pressed shirts, blazers, and chinos or native wear on Fridays for men. Keep jewellery polished and shoes clean.',
  church:
    'For Sunday service: modest midi or full-length dresses with sleeves, or smart native wear. Structured bags and tasteful jewellery. Avoid anything too revealing.',
  date:
    'For date night: a satin slip or lace midi with heels, or dark jeans with a fine knit and blazer. Swap flats for heels and add a statement bag to lift a daytime look.',
  casual:
    'For everyday Lagos life: breathable cotton, clean sneakers or leather sandals, a crossbody or tote. Ankara tops with jeans work for casual Fridays and hangouts.',
  party:
    'For parties and birthdays: sequins, corset styles, or bold Ankara with statement earrings and a mini bag. Keep one focal piece and let accessories support it.',
  travel:
    'For airport and holiday dressing: relaxed linen or cotton, easy layers, clean runners, and a roomy tote or crossbody. Comfort first, still put together.',
  gift:
    'Good gifts: beaded clutches, hoop earrings, scarves, loafers, or a classic watch. Stick to versatile colours the recipient already wears.',
}

const weddingItems = () =>
  ['ankara-wrap-midi-dress', 'gold-block-heels', 'beaded-clutch-bag', 'gold-hoop-earrings'].map(byId)

const brotherItems = () =>
  ['cargo-pants', 'oversized-graphic-tee', 'white-leather-sneakers'].map(byId)

function makeLook(id, name, items, budget) {
  return {
    id,
    name,
    budget: budget || 80000,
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
  return /more casual|casual version|make it casual|dial down/i.test(message) && !/smart casual|brother/i.test(message)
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

function extractBudget(message) {
  const text = message.replace(/\s/g, '')
  const naira = text.match(/₦([\d,]+)/)
  if (naira) return Number(naira[1].replace(/,/g, ''))
  const under = text.match(/(?:under|below|within|max|upto|budgetof)(₦?[\d,]+)/i)
  if (under) return Number(under[1].replace(/[₦,]/g, ''))
  const plain = text.match(/([\d]+)k\b/i)
  if (plain) return Number(plain[1]) * 1000
  return null
}

const occasionRules = [
  { id: 'wedding', re: /wedding|owambe|aso ebi|engagement|traditional marriage/i, label: 'Wedding guest' },
  { id: 'office', re: /office|work|meeting|interview|corporate|business/i, label: 'Office' },
  { id: 'church', re: /church|service|sunday|fellowship|masquerade/i, label: 'Church' },
  { id: 'date', re: /date|dinner|romantic|anniversary/i, label: 'Date night' },
  { id: 'casual', re: /casual|everyday|errand|hangout|chill|streetwear/i, label: 'Casual' },
  { id: 'party', re: /party|club|birthday|celebration|festival/i, label: 'Party' },
  { id: 'travel', re: /travel|airport|flight|holiday|vacation/i, label: 'Travel' },
  { id: 'gift', re: /gift|present|birthday gift/i, label: 'Gift' },
]

function detectOccasion(message) {
  for (const rule of occasionRules) {
    if (rule.re.test(message)) return rule
  }
  return null
}

function productsForOccasion(occasionId, budget) {
  const occasionMap = {
    wedding: ['Wedding guest'],
    office: ['Office'],
    church: ['Church'],
    date: ['Date night'],
    casual: ['Casual'],
    party: ['Party', 'Date night', 'Wedding guest'],
    travel: ['Travel', 'Casual'],
    gift: ['Wedding guest', 'Office', 'Casual'],
  }
  const labels = occasionMap[occasionId] || []
  let pool = products.filter((p) => p.occasions.some((o) => labels.includes(o)))
  if (budget) pool = pool.filter((p) => p.price <= budget)
  if (pool.length < 3) {
    const extras = products
      .filter((p) => !pool.includes(p) && (!budget || p.price <= budget))
      .sort((a, b) => b.rating - a.rating)
    pool = [...pool, ...extras]
  }
  // Prefer a complete outfit: main piece, second piece, shoes, accessory
  const slotPriority = [
    (p) => p.categories.includes('Dresses') || p.categories.includes('Native wear'),
    (p) =>
      p.categories.includes('Tops') ||
      p.categories.includes('Bottoms') ||
      p.categories.includes('Jackets'),
    (p) => p.categories.includes('Shoes'),
    (p) => p.categories.includes('Bags') || p.categories.includes('Accessories'),
  ]
  const scored = [...pool].sort((a, b) => {
    const sa = slotPriority.findIndex((fn) => fn(a))
    const sb = slotPriority.findIndex((fn) => fn(b))
    const ra = (sa === -1 ? 9 : sa)
    const rb = (sb === -1 ? 9 : sb)
    if (ra !== rb) return ra - rb
    return b.rating * b.reviewCount - a.rating * a.reviewCount
  })
  const picked = []
  const seen = new Set()
  for (const fn of slotPriority) {
    const match = scored.find((p) => fn(p) && !seen.has(p.id))
    if (match) {
      picked.push(match)
      seen.add(match.id)
    }
  }
  for (const p of scored) {
    if (picked.length >= 4) break
    if (!seen.has(p.id)) {
      picked.push(p)
      seen.add(p.id)
    }
  }
  return picked.length ? picked : scored
}

function buildAdviceLook(occasion, budget) {
  const picks = productsForOccasion(occasion.id, budget).slice(0, 4)
  if (picks.length === 0) return null
  const total = picks.reduce((sum, p) => sum + p.price, 0)
  const name = occasion.label || 'Your look'
  const id = `advice-${occasion.id}-${budget || 'any'}`
  if (budget && total > budget) {
    const affordable = productsForOccasion(occasion.id, budget)
    const fitted = []
    let sum = 0
    for (const p of affordable) {
      if (sum + p.price <= budget && fitted.length < 4) {
        fitted.push(p)
        sum += p.price
      }
    }
    if (fitted.length >= 2) {
      return makeLook(id, name, fitted, budget)
    }
  }
  return makeLook(id, name, picks, budget)
}

function adviceReply(message) {
  const occasion = detectOccasion(message)
  const budget = extractBudget(message)
  const styleMatch = message.match(
    /smart casual|formal|traditional|sporty|relaxed|elegant|classic|boho/i,
  )
  const style = styleMatch ? styleMatch[0] : null

  if (occasion) {
    const look = buildAdviceLook(occasion, budget)
    if (look) {
      const budgetLine = budget
        ? `Pieces stay under ${formatMoney(budget)}.`
        : 'Here are pieces that match the occasion.'
      const tip = occasionTips[occasion.id] ? ` ${occasionTips[occasion.id]}` : ''
      const styleLine = style ? ` A ${style.toLowerCase()} take on this.` : ''
      return {
        look,
        blocks: [
          {
            type: 'text',
            text: `For ${occasion.label.toLowerCase()}, start with this. ${budgetLine}${tip}${styleLine}`.trim(),
          },
          { type: 'look', look },
          { type: 'chips', options: ['Cheaper', 'More casual', 'Different colours'] },
        ],
      }
    }
  }

  if (style) {
    const picks = products
      .filter((p) => !budget || p.price <= budget)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3)
    if (picks.length) {
      return {
        blocks: [
          {
            type: 'text',
            text: `For a ${style.toLowerCase()} outfit, try these pieces${
              budget ? ` under ${formatMoney(budget)}` : ''
            }. Tell me the occasion for a full look.`,
          },
          {
            type: 'products',
            products: picks,
            reasons: Object.fromEntries(picks.map((p) => [p.id, productReason(p.id)])),
          },
          { type: 'chips', options: ['Cheaper', 'Add a bag'] },
        ],
      }
    }
  }

  if (budget && budget <= 60000) {
    const affordable = products.filter((p) => p.price <= budget).sort((a, b) => b.rating - a.rating)
    const picks = affordable.slice(0, 3)
    if (picks.length) {
      return {
        blocks: [
          {
            type: 'text',
            text: `With ${formatMoney(budget)}, these are strong options. Tell me where you are going for a full outfit.`,
          },
          {
            type: 'products',
            products: picks,
            reasons: Object.fromEntries(picks.map((p) => [p.id, productReason(p.id)])),
          },
          { type: 'chips', options: ['More casual', 'Different colours'] },
        ],
      }
    }
  }

  return {
    blocks: [
      {
        type: 'text',
        text: 'Tell me the occasion, the vibe and your max budget. For example: date night under ₦100,000 or smart casual for church.',
      },
      { type: 'chips', options: ['Wedding guest', 'Office', 'Date night'] },
    ],
  }
}

function weddingReply(budget) {
  const cap = budget || 80000
  const look = makeLook('wedding-ankara', 'Wedding guest', weddingItems(), cap)
  const left = cap - look.total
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
        text:
          left >= 0
            ? `You have ${formatMoney(left)} left. The silk head wrap is ${formatMoney(8000)} if you want it.`
            : `The silk head wrap is ${formatMoney(8000)} if you want to complete the look.`,
      },
      { type: 'products', products: [byId('silk-head-wrap')] },
      { type: 'chips', options: ['Cheaper', 'Different colours'] },
    ],
  }
}

function brotherReply() {
  const look = makeLook('smart-casual-brother', 'Smart casual', brotherItems(), 60000)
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
      { type: 'text', text: 'These pieces work well with leather loafers.' },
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
  const look = makeLook(`${lastLook.id}-cheaper`, lastLook.name, items, lastLook.budget)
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

function looksLikePreset(text) {
  return (
    isWeddingBudget(text) ||
    isBrotherStreetwear(text) ||
    isSizeAnkara(text) ||
    isLoafers(text)
  )
}

export function matchZuriReply(message, { lastLook } = {}) {
  const text = message.trim()
  if (isCheaper(text)) return cheaperReply(lastLook)
  if (isDifferentColours(text)) return coloursReply(lastLook)
  if (isAddABag(text)) return addABagReply()
  if (isMoreCasual(text)) return moreCasualReply()
  if (isSizeAnkara(text)) return sizeReply()

  const budget = extractBudget(text)
  if (isWeddingBudget(text)) return weddingReply(budget)
  if (isBrotherStreetwear(text)) return brotherReply()
  if (isLoafers(text)) return loafersReply()

  if (looksLikePreset(text)) return adviceReply(text)

  // Free-form: what to wear, outfit ideas, style questions
  if (
    /what (should|can|do) i wear|what to wear|outfit|dress me|suggest|recommend|wear for|how should i dress|help me (pick|choose|dress)/i.test(
      text,
    ) ||
    detectOccasion(text) ||
    extractBudget(text) ||
    /smart casual|formal|traditional|sporty|elegant|classic/i.test(text)
  ) {
    return adviceReply(text)
  }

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
