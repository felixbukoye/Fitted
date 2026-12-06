export const user = {
  id: 'u-felix',
  name: 'Felix Adekunle',
  firstName: 'Felix',
  age: 28,
  city: 'Lagos',
  phone: '+234 801 234 5678',
  address: '14 Adeola Odeku Street, Victoria Island, Lagos',
  sizes: {
    dress: 'UK 12',
    shoes: 'EU 39',
    top: 'S',
  },
}

export const measurements = {
  bust: 92,
  waist: 74,
  hips: 100,
  unit: 'cm',
}

export const initialStyleTags = ['Owambe', 'Streetwear']

export const styleTagOptions = [
  'Owambe',
  'Streetwear',
  'Ankara',
  'Office',
  'Casual',
  'Date night',
]

export const sellers = [
  { id: 'tolu-atelier', name: 'Tolu Atelier', city: 'Lagos', rating: 4.7 },
  { id: 'sole-society', name: 'Sole Society', city: 'Lagos', rating: 4.6 },
  { id: 'adire-house', name: 'Adire House', city: 'Abeokuta', rating: 4.8 },
  { id: 'oba-tailors', name: 'Oba Tailors', city: 'Ibadan', rating: 4.5 },
  { id: 'street-theory', name: 'Street Theory', city: 'Lagos', rating: 4.6 },
]

export const sellerCopy = {
  'tolu-atelier': {
    about: [
      'Made to order pieces from our Lagos studio.',
      'We ship across Nigeria in 2 to 3 days.',
    ],
  },
  'sole-society': {
    about: [
      'Shoes and bags for work and weekends.',
      'Free returns within 7 days.',
    ],
  },
  'adire-house': {
    about: [
      'Hand dyed adire and beaded accessories.',
      'Based in Abeokuta since 2014.',
    ],
  },
  'oba-tailors': {
    about: [
      'Custom senator and agbada in Ibadan.',
      'Fittings by appointment.',
    ],
  },
  'street-theory': {
    about: [
      'Streetwear staples cut for everyday wear.',
      'New drops every Friday.',
    ],
  },
}

export const categories = [
  { id: 'dresses', label: 'Dresses', image: '/img/p-dress.jpg' },
  { id: 'tops', label: 'Tops', image: '/img/p-tee.jpg' },
  { id: 'native-wear', label: 'Native wear', image: '/img/p-senator.jpg' },
  { id: 'streetwear', label: 'Streetwear', image: '/img/p-cargo.jpg' },
  { id: 'shoes', label: 'Shoes', image: '/img/p-sneakers.jpg' },
  { id: 'bags', label: 'Bags', image: '/img/p-tote.jpg' },
  { id: 'accessories', label: 'Accessories', image: '/img/p-hoops.jpg' },
  { id: 'jackets', label: 'Jackets', image: '/img/p-denim.jpg' },
  { id: 'bottoms', label: 'Bottoms', image: '/img/p-jeans.jpg' },
]

export const categoryOrder = [
  'Dresses',
  'Tops',
  'Native wear',
  'Shoes',
  'Bags',
  'Accessories',
  'Streetwear',
  'Jackets',
  'Bottoms',
]

export const occasions = ['Wedding guest', 'Office', 'Church', 'Date night', 'Casual']

export const trendingSearches = [
  'Ankara dress',
  'White sneakers',
  'Owambe styles',
  'Senator set',
  'Tote bag',
]

export const recentSearches = ['Ankara dress', 'Tote bag']

const ukSizes = (soldOut = []) =>
  ['UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'UK 18'].map((label) => ({
    label,
    soldOut: soldOut.includes(label),
  }))

const euSizes = (labels, soldOut = []) =>
  labels.map((label) => ({ label, soldOut: soldOut.includes(label) }))

const letterSizes = (labels) => labels.map((label) => ({ label }))

const oneSize = () => [{ label: 'One size' }]

export const products = [
  {
    id: 'ankara-wrap-midi-dress',
    name: 'Ankara wrap midi dress',
    price: 28500,
    sellerId: 'tolu-atelier',
    categories: ['Dresses'],
    occasions: ['Wedding guest', 'Date night', 'Church'],
    tags: ['Ankara', 'Owambe'],
    colours: [
      { name: 'Indigo', hex: '#2E3A59' },
      { name: 'Orange', hex: '#F26B1D' },
      { name: 'Cream', hex: '#F5EDE3' },
    ],
    rating: 4.7,
    reviewCount: 186,
    sizes: ukSizes(['UK 8', 'UK 16']),
    image: '/img/p-dress.jpg',
    gallery: ['/img/p-dress.jpg', '/img/p-lace.jpg', '/img/p-headwrap.jpg'],
    badge: 'Zuri pick',
  },
  {
    id: 'gold-block-heels',
    name: 'Gold block heels',
    price: 24000,
    previousPrice: 27000,
    sellerId: 'sole-society',
    categories: ['Shoes'],
    occasions: ['Wedding guest', 'Date night', 'Church'],
    tags: ['Owambe', 'Date night'],
    colours: [
      { name: 'Gold', hex: '#C9A227' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.6,
    reviewCount: 94,
    sizes: euSizes(['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42'], ['EU 36']),
    image: '/img/p-gold-heels.jpg',
    gallery: ['/img/p-gold-heels.jpg', '/img/p-heel.jpg', '/img/p-clutch.jpg'],
    badge: 'Sale',
  },
  {
    id: 'beaded-clutch-bag',
    name: 'Beaded clutch bag',
    price: 12500,
    sellerId: 'adire-house',
    categories: ['Bags'],
    occasions: ['Wedding guest', 'Date night'],
    tags: ['Owambe'],
    colours: [
      { name: 'Ivory', hex: '#F5EDE3' },
      { name: 'Emerald', hex: '#1F7A5C' },
      { name: 'Gold', hex: '#C9A227' },
    ],
    rating: 4.8,
    reviewCount: 57,
    sizes: oneSize(),
    image: '/img/p-clutch.jpg',
    gallery: ['/img/p-clutch.jpg', '/img/p-hoops.jpg', '/img/p-tote.jpg'],
  },
  {
    id: 'gold-hoop-earrings',
    name: 'Gold hoop earrings',
    price: 6500,
    sellerId: 'adire-house',
    categories: ['Accessories'],
    occasions: ['Wedding guest', 'Office', 'Date night', 'Church'],
    tags: ['Owambe', 'Office'],
    colours: [
      { name: 'Gold', hex: '#C9A227' },
      { name: 'Silver', hex: '#C0C0C0' },
    ],
    rating: 4.5,
    reviewCount: 240,
    sizes: oneSize(),
    image: '/img/p-hoops.jpg',
    gallery: ['/img/p-hoops.jpg', '/img/p-clutch.jpg', '/img/p-headwrap.jpg'],
  },
  {
    id: 'silk-head-wrap',
    name: 'Silk head wrap',
    price: 8000,
    sellerId: 'tolu-atelier',
    categories: ['Accessories'],
    occasions: ['Church', 'Wedding guest', 'Casual'],
    tags: ['Ankara', 'Owambe'],
    colours: [
      { name: 'Rust', hex: '#CC4308' },
      { name: 'Mustard', hex: '#E8A317' },
      { name: 'Teal', hex: '#0F766E' },
    ],
    rating: 4.4,
    reviewCount: 63,
    sizes: oneSize(),
    image: '/img/p-headwrap.jpg',
    gallery: ['/img/p-headwrap.jpg', '/img/p-dress.jpg', '/img/p-lace.jpg'],
    badge: 'Zuri pick',
  },
  {
    id: 'lace-aso-ebi-set',
    name: 'Lace aso ebi set',
    price: 45000,
    sellerId: 'tolu-atelier',
    categories: ['Native wear', 'Dresses'],
    occasions: ['Wedding guest', 'Church'],
    tags: ['Owambe'],
    colours: [
      { name: 'Emerald', hex: '#1F7A5C' },
      { name: 'Wine', hex: '#7B2D43' },
      { name: 'Gold', hex: '#C9A227' },
    ],
    rating: 4.8,
    reviewCount: 76,
    sizes: ukSizes(),
    image: '/img/p-lace.jpg',
    gallery: ['/img/p-lace.jpg', '/img/p-dress.jpg', '/img/p-headwrap.jpg'],
    badge: 'New',
  },
  {
    id: 'senator-native-set',
    name: 'Senator native set',
    price: 38000,
    sellerId: 'oba-tailors',
    categories: ['Native wear'],
    occasions: ['Wedding guest', 'Office', 'Church'],
    tags: ['Owambe', 'Office'],
    colours: [
      { name: 'Navy', hex: '#1F2A44' },
      { name: 'Charcoal', hex: '#3A3A3A' },
    ],
    rating: 4.7,
    reviewCount: 112,
    sizes: letterSizes(['S', 'M', 'L', 'XL', 'XXL']),
    image: '/img/p-senator.jpg',
    gallery: ['/img/p-senator.jpg', '/img/p-denim.jpg', '/img/p-tee.jpg'],
  },
  {
    id: 'leather-loafers',
    name: 'Leather loafers',
    price: 32000,
    sellerId: 'sole-society',
    categories: ['Shoes'],
    occasions: ['Office', 'Casual'],
    tags: ['Office'],
    colours: [
      { name: 'Tan', hex: '#B07B4F' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.5,
    reviewCount: 88,
    sizes: euSizes(['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45', 'EU 46']),
    image: '/img/p-loafers.jpg',
    gallery: ['/img/p-loafers.jpg', '/img/p-sneakers.jpg', '/img/p-gold-heels.jpg'],
  },
  {
    id: 'white-leather-sneakers',
    name: 'White leather sneakers',
    price: 27000,
    sellerId: 'sole-society',
    categories: ['Shoes', 'Streetwear'],
    occasions: ['Casual'],
    tags: ['Streetwear', 'Casual'],
    colours: [
      { name: 'White', hex: '#F7F4F0' },
      { name: 'Grey', hex: '#9CA3AF' },
    ],
    rating: 4.6,
    reviewCount: 320,
    sizes: euSizes(['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45', 'EU 46']),
    image: '/img/p-sneakers.jpg',
    gallery: ['/img/p-sneakers.jpg', '/img/p-loafers.jpg', '/img/p-tee.jpg'],
  },
  {
    id: 'oversized-graphic-tee',
    name: 'Oversized graphic tee',
    price: 9500,
    sellerId: 'street-theory',
    categories: ['Tops', 'Streetwear'],
    occasions: ['Casual'],
    tags: ['Streetwear', 'Casual'],
    colours: [
      { name: 'White', hex: '#F7F4F0' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.3,
    reviewCount: 214,
    sizes: letterSizes(['S', 'M', 'L', 'XL']),
    image: '/img/p-tee.jpg',
    gallery: ['/img/p-tee.jpg', '/img/p-cargo.jpg', '/img/p-denim.jpg'],
  },
  {
    id: 'cargo-pants',
    name: 'Cargo pants',
    price: 18000,
    sellerId: 'street-theory',
    categories: ['Bottoms', 'Streetwear'],
    occasions: ['Casual'],
    tags: ['Streetwear', 'Casual'],
    colours: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Black', hex: '#1D1612' },
      { name: 'Sand', hex: '#D6C6A8' },
    ],
    rating: 4.5,
    reviewCount: 156,
    sizes: letterSizes(['S', 'M', 'L', 'XL']),
    image: '/img/p-cargo.jpg',
    gallery: ['/img/p-cargo.jpg', '/img/p-tee.jpg', '/img/p-denim.jpg'],
  },
  {
    id: 'denim-jacket',
    name: 'Denim jacket',
    price: 22000,
    sellerId: 'street-theory',
    categories: ['Jackets', 'Streetwear'],
    occasions: ['Casual', 'Date night'],
    tags: ['Streetwear', 'Casual'],
    colours: [
      { name: 'Indigo', hex: '#4A5D75' },
      { name: 'Light wash', hex: '#A8B8C8' },
    ],
    rating: 4.4,
    reviewCount: 98,
    sizes: letterSizes(['S', 'M', 'L', 'XL']),
    image: '/img/p-denim.jpg',
    gallery: ['/img/p-denim.jpg', '/img/p-tee.jpg', '/img/p-cargo.jpg'],
    badge: 'New',
  },
  {
    id: 'canvas-tote-bag',
    name: 'Canvas tote bag',
    price: 15000,
    sellerId: 'adire-house',
    categories: ['Bags'],
    occasions: ['Casual', 'Office'],
    tags: ['Casual', 'Office'],
    colours: [
      { name: 'Natural', hex: '#E5D9C8' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.7,
    reviewCount: 45,
    sizes: oneSize(),
    image: '/img/p-tote.jpg',
    gallery: ['/img/p-tote.jpg', '/img/p-clutch.jpg', '/img/p-tee.jpg'],
  },
]

export const productCopy = {
  'ankara-wrap-midi-dress': {
    description:
      'A wrap midi dress in bold Ankara print, cut for easy movement and a flattering fit.',
    details: 'Midi length. Adjustable wrap waist. Side pockets.',
    fabric: '100% cotton Ankara. Hand wash cold. Do not bleach.',
  },
  'gold-block-heels': {
    description:
      'Block heel sandals with a slim ankle strap, made for long wedding days.',
    details: 'Heel height 5 cm. Padded insole. Ankle strap closure.',
    fabric: 'Synthetic leather upper. Wipe clean with a soft cloth.',
  },
  'beaded-clutch-bag': {
    description:
      'A beaded clutch that holds your phone, cards and lipstick with ease.',
    details: 'Magnetic closure. Detachable chain strap. Lined interior.',
    fabric: 'Beaded shell. Spot clean only.',
  },
  'gold-hoop-earrings': {
    description:
      'Lightweight gold hoops that finish both office looks and evening styles.',
    details: 'Diameter 3 cm. Hypoallergenic posts. Push back closure.',
    fabric: 'Gold plated brass.',
  },
  'silk-head-wrap': {
    description:
      'A silk blend head wrap that holds its shape from morning to night.',
    details: 'One size. No pins needed. Reversible print.',
    fabric: 'Silk blend. Hand wash cold. Hang dry.',
  },
  'lace-aso-ebi-set': {
    description:
      'A lace aso ebi set with gold embroidery, ready for wedding season.',
    details: 'Two piece set. Made to order. Free fitting in Lagos.',
    fabric: 'Cotton lace with lining. Dry clean only.',
  },
  'senator-native-set': {
    description:
      'A tailored senator set with a clean tunic line and matching trousers.',
    details: 'Two piece set. Side slit tunic. Straight leg trousers.',
    fabric: 'Cotton blend. Machine wash cold.',
  },
  'leather-loafers': {
    description:
      'Soft leather loafers that move from desk to dinner without a break.',
    details: 'Slip on. Rubber sole. Full grain leather.',
    fabric: 'Leather upper. Condition regularly.',
  },
  'white-leather-sneakers': {
    description:
      'Clean white leather sneakers that go with almost everything you own.',
    details: 'Low top. Lace up. Cushioned footbed.',
    fabric: 'Leather upper. Wipe clean.',
  },
  'oversized-graphic-tee': {
    description:
      'An oversized graphic tee in soft cotton, cut for a relaxed fit.',
    details: 'Drop shoulder. Unisex fit. Ribbed collar.',
    fabric: '100% cotton. Machine wash cold.',
  },
  'cargo-pants': {
    description:
      'Relaxed cargo pants with deep pockets and an easy taper.',
    details: 'Six pockets. Elastic cuff. Mid rise.',
    fabric: 'Cotton twill. Machine wash cold.',
  },
  'denim-jacket': {
    description:
      'A classic denim jacket with a slightly oversized shape.',
    details: 'Button front. Chest pockets. Mid weight denim.',
    fabric: '100% cotton denim. Machine wash cold.',
  },
  'canvas-tote-bag': {
    description:
      'A roomy canvas tote for market runs, gym kit and daily errands.',
    details: 'Interior pocket. Reinforced straps. Holds up to 8 kg.',
    fabric: 'Heavy canvas. Spot clean.',
  },
}

export const defaultCopy = {
  description: 'A wardrobe staple from a trusted Nigerian seller.',
  details: 'True to size. Easy to care for.',
  fabric: 'Machine wash cold. Do not bleach.',
}

export const sizeChart = [
  { size: 'UK 8', bust: 84, waist: 66, hips: 92 },
  { size: 'UK 10', bust: 88, waist: 70, hips: 96 },
  { size: 'UK 12', bust: 92, waist: 74, hips: 100 },
  { size: 'UK 14', bust: 96, waist: 78, hips: 104 },
  { size: 'UK 16', bust: 100, waist: 82, hips: 108 },
  { size: 'UK 18', bust: 104, waist: 86, hips: 112 },
]

export function sizeFromMeasurements(bust, waist, hips) {
  const row = sizeChart.find(
    (r) => bust <= r.bust && waist <= r.waist && hips <= r.hips,
  )
  return row || sizeChart[sizeChart.length - 1]
}

export const initialWishlist = ['gold-block-heels', 'canvas-tote-bag']

export const deliveryOptions = [
  { id: 'standard', label: 'Standard', fee: 2500, eta: '2 to 3 days' },
  { id: 'express', label: 'Express', fee: 4500, eta: 'next day' },
]

export const paymentOptions = [
  { id: 'pay-on-delivery', label: 'Pay on delivery', note: 'Lagos only' },
]

export const orders = [
  {
    id: 'FT-19877',
    status: 'delivered',
    placedOn: '2026-11-16',
    deliveredOn: '2026-11-22',
    address: user.address,
    deliveryId: 'standard',
    items: [
      {
        productId: 'cargo-pants',
        name: 'Cargo pants',
        size: 'M',
        colour: 'Olive',
        qty: 1,
        price: 18000,
      },
      {
        productId: 'oversized-graphic-tee',
        name: 'Oversized graphic tee',
        size: 'S',
        colour: 'White',
        qty: 1,
        price: 9500,
      },
    ],
    total: 27500,
  },
]

export const reviewsByProduct = {
  'ankara-wrap-midi-dress': [
    {
      id: 'rev-1',
      author: 'Adaeze N.',
      rating: 5,
      date: '2026-11-02',
      sizeBought: 'UK 12',
      body: 'The wrap sits well and the length is perfect for a wedding.',
      photos: ['/img/p-dress.jpg', '/img/p-lace.jpg'],
    },
    {
      id: 'rev-2',
      author: 'Funke A.',
      rating: 4,
      date: '2026-10-18',
      sizeBought: 'UK 14',
      body: 'Lovely fabric. The sleeves were a little tight on me.',
      photos: [],
    },
    {
      id: 'rev-3',
      author: 'Chioma E.',
      rating: 5,
      date: '2026-09-27',
      sizeBought: 'UK 12',
      body: 'I got so many compliments at my sister engagement party.',
      photos: ['/img/p-dress.jpg'],
    },
    {
      id: 'rev-4',
      author: 'Bimpe K.',
      rating: 4,
      date: '2026-11-10',
      sizeBought: 'UK 10',
      body: 'True to size and the colours are richer in person.',
      photos: ['/img/p-headwrap.jpg', '/img/p-dress.jpg', '/img/p-lace.jpg'],
    },
    {
      id: 'rev-5',
      author: 'Nneka I.',
      rating: 3,
      date: '2026-08-14',
      sizeBought: 'UK 16',
      body: 'Nice dress but the tie could be a little longer.',
      photos: [],
    },
    {
      id: 'rev-6',
      author: 'Zainab O.',
      rating: 5,
      date: '2026-10-05',
      sizeBought: 'UK 12',
      body: 'Delivery was quick and the fit on UK 12 was spot on.',
      photos: ['/img/p-dress.jpg', '/img/p-clutch.jpg'],
    },
  ],
}

export const heroImage = '/img/hero-main.jpg'
