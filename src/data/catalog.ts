export type Product = {
  id: string
  name: string
  price: number
  seller: string
  image: string
  badge?: 'New' | 'Sale' | 'Zuri pick'
  category: string
  colors: { name: string; hex: string }[]
  sizes: { label: string; soldOut?: boolean }[]
  description: string
}

export const products: Product[] = [
  {
    id: 'blazer-orange',
    name: 'Orange tailored blazer',
    price: 48500,
    seller: 'Adebayo Studio',
    image: '/img/p-blazer.jpg',
    badge: 'Zuri pick',
    category: 'Women',
    colors: [
      { name: 'Orange', hex: '#F26B1D' },
      { name: 'Cream', hex: '#F5EDE3' },
      { name: 'Black', hex: '#1D1612' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL', soldOut: true },
      { label: 'XXL' },
    ],
    description: 'A single breasted blazer with a soft shoulder and a clean, cropped hem. Works over denim or a slip dress.',
  },
  {
    id: 'dress-ankara',
    name: 'Ankara wrap midi dress',
    price: 36000,
    seller: 'Ifeoma Threads',
    image: '/img/p-dress.jpg',
    badge: 'New',
    category: 'Women',
    colors: [
      { name: 'Indigo', hex: '#2E3A59' },
      { name: 'Orange', hex: '#F26B1D' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XXL' },
    ],
    description: 'A true wrap midi cut from soft ankara cotton, with a tie waist and elbow length sleeves.',
  },
  {
    id: 'sneakers-white',
    name: 'Court sneakers',
    price: 42500,
    seller: 'Kicks Lagos',
    image: '/img/p-sneakers.jpg',
    badge: 'Sale',
    category: 'Shoes',
    colors: [
      { name: 'White', hex: '#F7F4F0' },
      { name: 'Sand', hex: '#D9C7B0' },
    ],
    sizes: [
      { label: '40' },
      { label: '41' },
      { label: '42', soldOut: true },
      { label: '43' },
      { label: '44' },
    ],
    description: 'Low profile leather sneakers on a cushioned sole. Sizes run true to fit.',
  },
  {
    id: 'tote-tan',
    name: 'Tan leather tote',
    price: 65000,
    seller: 'Ada Leather',
    image: '/img/p-tote.jpg',
    category: 'Bags',
    colors: [
      { name: 'Tan', hex: '#B07B4F' },
      { name: 'Black', hex: '#1D1612' },
    ],
    sizes: [{ label: 'One size' }],
    description: 'A structured tote in full grain leather with a zip top and an interior pocket.',
  },
  {
    id: 'denim-jacket',
    name: 'Washed denim jacket',
    price: 39500,
    seller: 'Thread Lagos',
    image: '/img/p-denim.jpg',
    badge: 'New',
    category: 'Women',
    colors: [{ name: 'Indigo', hex: '#4A5D75' }],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
    ],
    description: 'A relaxed denim jacket with a washed finish, cut to sit at the hip.',
  },
  {
    id: 'jeans-straight',
    name: 'Straight leg jeans',
    price: 28500,
    seller: 'Thread Lagos',
    image: '/img/p-jeans.jpg',
    category: 'Women',
    colors: [
      { name: 'Light wash', hex: '#A8B8C8' },
      { name: 'Mid wash', hex: '#6E86A0' },
    ],
    sizes: [
      { label: '26' },
      { label: '28' },
      { label: '30', soldOut: true },
      { label: '32' },
    ],
    description: 'High rise straight leg jeans in a soft stretch denim with a clean hem.',
  },
  {
    id: 'heel-block',
    name: 'Block heel sandals',
    price: 31000,
    seller: 'Ada Leather',
    image: '/img/p-heel.jpg',
    badge: 'Zuri pick',
    category: 'Shoes',
    colors: [
      { name: 'Tan', hex: '#B07B4F' },
      { name: 'Black', hex: '#1D1612' },
    ],
    sizes: [
      { label: '38' },
      { label: '39' },
      { label: '40' },
      { label: '41', soldOut: true },
    ],
    description: 'A mid block heel sandal with an ankle strap, stable enough for all day wear.',
  },
  {
    id: 'shirt-linen',
    name: 'Linen camp shirt',
    price: 24500,
    seller: 'Adebayo Studio',
    image: '/img/p-shirt.jpg',
    category: 'Men',
    colors: [
      { name: 'Cream', hex: '#F5EDE3' },
      { name: 'Sky', hex: '#B7C9D6' },
    ],
    sizes: [
      { label: 'S' },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
    ],
    description: 'A relaxed camp collar shirt in breathable linen, finished with a straight hem.',
  },
  {
    id: 'knit-beige',
    name: 'Ribbed knit sweater',
    price: 26500,
    seller: 'Ifeoma Threads',
    image: '/img/p-knit.jpg',
    badge: 'Sale',
    category: 'Women',
    colors: [
      { name: 'Beige', hex: '#D9C7B0' },
      { name: 'Rust', hex: '#CC4308' },
    ],
    sizes: [
      { label: 'S', soldOut: true },
      { label: 'M' },
      { label: 'L' },
      { label: 'XL' },
    ],
    description: 'A soft ribbed knit with a round neck, light enough for Lagos evenings.',
  },
]

export const categories = [
  { id: 'women', label: 'Women', image: '/img/p-dress.jpg' },
  { id: 'men', label: 'Men', image: '/img/p-shirt.jpg' },
  { id: 'shoes', label: 'Shoes', image: '/img/p-sneakers.jpg' },
  { id: 'bags', label: 'Bags', image: '/img/p-tote.jpg' },
  { id: 'accessories', label: 'Extras', image: '/img/p-heel.jpg' },
]

export type Outfit = {
  id: string
  name: string
  itemIds: string[]
}

export const outfits: Outfit[] = [
  { id: 'out-1', name: 'Friday dinner', itemIds: ['blazer-orange', 'dress-ankara', 'heel-block', 'tote-tan'] },
  { id: 'out-2', name: 'Weekend market', itemIds: ['knit-beige', 'jeans-straight', 'sneakers-white', 'tote-tan'] },
  { id: 'out-3', name: 'Office soft launch', itemIds: ['shirt-linen', 'jeans-straight', 'heel-block', 'blazer-orange'] },
]

export const productById = (id: string) => products.find((p) => p.id === id)!

export const naira = (amount: number) => '₦' + amount.toLocaleString('en-NG')

export const shippingFee = 2500
