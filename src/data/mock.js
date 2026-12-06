export const user = {
  id: 'u-bisi',
  name: 'Bisi Adekunle',
  firstName: 'Bisi',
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

export const sellers = [
  { id: 'tolu-atelier', name: 'Tolu Atelier', city: 'Lagos', rating: 4.7 },
  { id: 'sole-society', name: 'Sole Society', city: 'Lagos', rating: 4.6 },
  { id: 'adire-house', name: 'Adire House', city: 'Abeokuta', rating: 4.8 },
  { id: 'oba-tailors', name: 'Oba Tailors', city: 'Ibadan', rating: 4.5 },
  { id: 'street-theory', name: 'Street Theory', city: 'Lagos', rating: 4.6 },
]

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

export const occasions = ['Wedding guest', 'Office', 'Church', 'Date night', 'Casual']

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
    colours: [
      { name: 'Indigo', hex: '#2E3A59' },
      { name: 'Orange', hex: '#F26B1D' },
      { name: 'Cream', hex: '#F5EDE3' },
    ],
    rating: 4.7,
    reviewCount: 186,
    sizes: ukSizes(['UK 8', 'UK 16']),
    image: '/img/p-dress.jpg',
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
    colours: [
      { name: 'Gold', hex: '#C9A227' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.6,
    reviewCount: 94,
    sizes: euSizes(['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42'], ['EU 36']),
    image: '/img/p-gold-heels.jpg',
    badge: 'Sale',
  },
  {
    id: 'beaded-clutch-bag',
    name: 'Beaded clutch bag',
    price: 12500,
    sellerId: 'adire-house',
    categories: ['Bags'],
    occasions: ['Wedding guest', 'Date night'],
    colours: [
      { name: 'Ivory', hex: '#F5EDE3' },
      { name: 'Emerald', hex: '#1F7A5C' },
      { name: 'Gold', hex: '#C9A227' },
    ],
    rating: 4.8,
    reviewCount: 57,
    sizes: oneSize(),
    image: '/img/p-clutch.jpg',
  },
  {
    id: 'gold-hoop-earrings',
    name: 'Gold hoop earrings',
    price: 6500,
    sellerId: 'adire-house',
    categories: ['Accessories'],
    occasions: ['Wedding guest', 'Office', 'Date night', 'Church'],
    colours: [
      { name: 'Gold', hex: '#C9A227' },
      { name: 'Silver', hex: '#C0C0C0' },
    ],
    rating: 4.5,
    reviewCount: 240,
    sizes: oneSize(),
    image: '/img/p-hoops.jpg',
  },
  {
    id: 'silk-head-wrap',
    name: 'Silk head wrap',
    price: 8000,
    sellerId: 'tolu-atelier',
    categories: ['Accessories'],
    occasions: ['Church', 'Wedding guest', 'Casual'],
    colours: [
      { name: 'Rust', hex: '#CC4308' },
      { name: 'Mustard', hex: '#E8A317' },
      { name: 'Teal', hex: '#0F766E' },
    ],
    rating: 4.4,
    reviewCount: 63,
    sizes: oneSize(),
    image: '/img/p-headwrap.jpg',
    badge: 'Zuri pick',
  },
  {
    id: 'lace-aso-ebi-set',
    name: 'Lace aso ebi set',
    price: 45000,
    sellerId: 'tolu-atelier',
    categories: ['Native wear', 'Dresses'],
    occasions: ['Wedding guest', 'Church'],
    colours: [
      { name: 'Emerald', hex: '#1F7A5C' },
      { name: 'Wine', hex: '#7B2D43' },
      { name: 'Gold', hex: '#C9A227' },
    ],
    rating: 4.8,
    reviewCount: 76,
    sizes: ukSizes(),
    image: '/img/p-lace.jpg',
    badge: 'New',
  },
  {
    id: 'senator-native-set',
    name: 'Senator native set',
    price: 38000,
    sellerId: 'oba-tailors',
    categories: ['Native wear'],
    occasions: ['Wedding guest', 'Office', 'Church'],
    colours: [
      { name: 'Navy', hex: '#1F2A44' },
      { name: 'Charcoal', hex: '#3A3A3A' },
    ],
    rating: 4.7,
    reviewCount: 112,
    sizes: letterSizes(['S', 'M', 'L', 'XL', 'XXL']),
    image: '/img/p-senator.jpg',
  },
  {
    id: 'leather-loafers',
    name: 'Leather loafers',
    price: 32000,
    sellerId: 'sole-society',
    categories: ['Shoes'],
    occasions: ['Office', 'Casual'],
    colours: [
      { name: 'Tan', hex: '#B07B4F' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.5,
    reviewCount: 88,
    sizes: euSizes(['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45', 'EU 46']),
    image: '/img/p-loafers.jpg',
  },
  {
    id: 'white-leather-sneakers',
    name: 'White leather sneakers',
    price: 27000,
    sellerId: 'sole-society',
    categories: ['Shoes', 'Streetwear'],
    occasions: ['Casual'],
    colours: [
      { name: 'White', hex: '#F7F4F0' },
      { name: 'Grey', hex: '#9CA3AF' },
    ],
    rating: 4.6,
    reviewCount: 320,
    sizes: euSizes(['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45', 'EU 46']),
    image: '/img/p-sneakers.jpg',
  },
  {
    id: 'oversized-graphic-tee',
    name: 'Oversized graphic tee',
    price: 9500,
    sellerId: 'street-theory',
    categories: ['Tops', 'Streetwear'],
    occasions: ['Casual'],
    colours: [
      { name: 'White', hex: '#F7F4F0' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.3,
    reviewCount: 214,
    sizes: letterSizes(['S', 'M', 'L', 'XL']),
    image: '/img/p-tee.jpg',
  },
  {
    id: 'cargo-pants',
    name: 'Cargo pants',
    price: 18000,
    sellerId: 'street-theory',
    categories: ['Bottoms', 'Streetwear'],
    occasions: ['Casual'],
    colours: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Black', hex: '#1D1612' },
      { name: 'Sand', hex: '#D6C6A8' },
    ],
    rating: 4.5,
    reviewCount: 156,
    sizes: letterSizes(['S', 'M', 'L', 'XL']),
    image: '/img/p-cargo.jpg',
  },
  {
    id: 'denim-jacket',
    name: 'Denim jacket',
    price: 22000,
    sellerId: 'street-theory',
    categories: ['Jackets', 'Streetwear'],
    occasions: ['Casual', 'Date night'],
    colours: [
      { name: 'Indigo', hex: '#4A5D75' },
      { name: 'Light wash', hex: '#A8B8C8' },
    ],
    rating: 4.4,
    reviewCount: 98,
    sizes: letterSizes(['S', 'M', 'L', 'XL']),
    image: '/img/p-denim.jpg',
    badge: 'New',
  },
  {
    id: 'canvas-tote-bag',
    name: 'Canvas tote bag',
    price: 15000,
    sellerId: 'adire-house',
    categories: ['Bags'],
    occasions: ['Casual', 'Office'],
    colours: [
      { name: 'Natural', hex: '#E5D9C8' },
      { name: 'Black', hex: '#1D1612' },
    ],
    rating: 4.7,
    reviewCount: 45,
    sizes: oneSize(),
    image: '/img/p-tote.jpg',
  },
]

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
      body: 'The wrap sits well and the length is perfect for a wedding.',
    },
    {
      id: 'rev-2',
      author: 'Funke A.',
      rating: 4,
      date: '2026-10-18',
      body: 'Lovely fabric. The sleeves were a little tight on me.',
    },
    {
      id: 'rev-3',
      author: 'Chioma E.',
      rating: 5,
      date: '2026-09-27',
      body: 'I got so many compliments at my sister engagement party.',
    },
    {
      id: 'rev-4',
      author: 'Bimpe K.',
      rating: 4,
      date: '2026-11-10',
      body: 'True to size and the colours are richer in person.',
    },
    {
      id: 'rev-5',
      author: 'Nneka I.',
      rating: 3,
      date: '2026-08-14',
      body: 'Nice dress but the tie could be a little longer.',
    },
    {
      id: 'rev-6',
      author: 'Zainab O.',
      rating: 5,
      date: '2026-10-05',
      body: 'Delivery was quick and the fit on UK 12 was spot on.',
    },
  ],
}

export const heroImage = '/img/hero-main.jpg'
