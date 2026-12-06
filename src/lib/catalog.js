import { categories, products, sellers } from '../data/mock'

export const defaultFilters = {
  sort: 'popular',
  sizes: [],
  colours: [],
  minPrice: 0,
  maxPrice: 100000,
  sellers: [],
  inStockOnly: false,
}

export const sortOptions = [
  { id: 'popular', label: 'Popular' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price low to high' },
  { id: 'price-desc', label: 'Price high to low' },
]

export function activeFilterCount(filters) {
  let n = 0
  if (filters.sizes.length) n += 1
  if (filters.colours.length) n += 1
  if (filters.sellers.length) n += 1
  if (filters.minPrice > defaultFilters.minPrice || filters.maxPrice < defaultFilters.maxPrice) n += 1
  if (filters.inStockOnly) n += 1
  return n
}

export function sellerName(sellerId) {
  return sellers.find((s) => s.id === sellerId)?.name ?? ''
}

export function displayBadge(product, styleTags = []) {
  if (product.badge === 'Zuri pick') return 'Zuri pick'
  if (product.tags?.some((tag) => styleTags.includes(tag))) return 'Zuri pick'
  return product.badge
}

export function filterProducts(list, filters) {
  return list.filter((p) => {
    if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s.label))) {
      return false
    }
    if (filters.colours.length && !p.colours.some((c) => filters.colours.includes(c.name))) {
      return false
    }
    if (filters.sellers.length && !filters.sellers.includes(p.sellerId)) return false
    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false
    if (filters.inStockOnly && p.sizes.every((s) => s.soldOut)) return false
    return true
  })
}

export function sortProducts(list, sort) {
  const next = [...list]
  if (sort === 'price-asc') return next.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return next.sort((a, b) => b.price - a.price)
  if (sort === 'newest') {
    return next.sort((a, b) => {
      const aNew = a.badge === 'New' ? 1 : 0
      const bNew = b.badge === 'New' ? 1 : 0
      if (aNew !== bNew) return bNew - aNew
      return b.rating - a.rating
    })
  }
  return next.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
}

export function productsForCategory(list, category) {
  if (!category) return list
  return list.filter((p) => p.categories.includes(category))
}

export function searchProducts(query, list = products) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return list.filter((p) => {
    const hay = [
      p.name,
      ...p.categories,
      ...p.occasions,
      ...(p.tags || []),
      sellerName(p.sellerId),
    ]
      .join(' ')
      .toLowerCase()
    return q.split(/\s+/).every((word) => hay.includes(word))
  })
}

export function searchSuggestions(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const fromProducts = products
    .filter((p) => p.name.toLowerCase().includes(q))
    .map((p) => ({
      text: p.name,
      category: p.categories[0],
      productId: p.id,
    }))
  const fromCategories = categories
    .filter((c) => c.label.toLowerCase().includes(q))
    .map((c) => ({
      text: c.label,
      category: 'Category',
      categoryLabel: c.label,
    }))
  const seen = new Set()
  return [...fromCategories, ...fromProducts]
    .filter((item) => {
      const key = item.text.toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .slice(0, 6)
}

export function allFilterSizes(list = products) {
  const labels = new Set()
  list.forEach((p) => p.sizes.forEach((s) => labels.add(s.label)))
  const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  return [...labels].sort((a, b) => {
    const ai = order.indexOf(a)
    const bi = order.indexOf(b)
    if (ai !== -1 && bi !== -1) return ai - bi
    if (ai !== -1) return -1
    if (bi !== -1) return 1
    return a.localeCompare(b)
  })
}

export function allFilterColours(list = products) {
  const map = new Map()
  list.forEach((p) => p.colours.forEach((c) => map.set(c.name, c.hex)))
  return [...map.entries()].map(([name, hex]) => ({ name, hex }))
}
