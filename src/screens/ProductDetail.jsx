import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Heart,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import SizeChip from '../components/ui/SizeChip'
import Swatch from '../components/ui/Swatch'
import Toast from '../components/ui/Toast'
import BottomSheet from '../components/ui/BottomSheet'
import CartButton from '../components/CartButton'
import { useStore } from '../store/StoreContext'
import {
  defaultCopy,
  products,
  productCopy,
  sellers,
} from '../data/mock'
import { sellerName } from '../lib/catalog'
import { formatMoney } from '../lib/format'
import { cn } from '../lib/cn'
import SizeGuide from './SizeGuide'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const { wishlist, styleTags, toggleWishlist, addToCart } = useStore()

  const product = products.find((p) => p.id === id)
  const copy = (product && productCopy[product.id]) || defaultCopy
  const seller = product && sellers.find((s) => s.id === product.sellerId)

  const [colour, setColour] = useState(product?.colours[0] || null)
  const [size, setSize] = useState('')
  const [sizeError, setSizeError] = useState(false)
  const [descOpen, setDescOpen] = useState(false)
  const [openRow, setOpenRow] = useState(null)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [sheetScroll, setSheetScroll] = useState(0)
  const [fly, setFly] = useState(null)

  const photoRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!product) return
    setColour(product.colours[0] || null)
    setSize('')
    setSizeError(false)
    setGalleryIndex(0)
    setDescOpen(false)
    setOpenRow(null)
    setSheetScroll(0)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [product])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 3000)
    return () => window.clearTimeout(timer)
  }, [toast])

  if (!product) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 bg-white px-5 text-center">
        <p className="text-body text-ink-700">Product not found.</p>
        <Button onClick={() => navigate('/shop')}>Back to shop</Button>
      </div>
    )
  }

  const saved = wishlist.includes(product.id)
  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const extraCount = Math.max(0, gallery.length - 3)
  const related = products
    .filter((p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c)))
    .slice(0, 3)
  const scale = reduceMotion ? 1 : Math.max(0.94, 1 - sheetScroll / 2400)

  function handleAdd() {
    if (!size) {
      setSizeError(true)
      scrollRef.current?.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      return
    }
    addToCart(product, size, colour?.name || product.colours[0]?.name)

    const from = photoRef.current?.getBoundingClientRect()
    const target = document.querySelector('[data-cart-target]')
    const to = target?.getBoundingClientRect()
    if (from && to && !reduceMotion) {
      setFly({
        src: product.image,
        from: { left: from.left, top: from.top, width: from.width, height: from.height },
        to: { left: to.left + to.width / 2 - 20, top: to.top + to.height / 2 - 20 },
      })
      window.setTimeout(() => setFly(null), 550)
    }

    setToast({ message: 'Added to cart', actionLabel: 'View cart' })
  }

  return (
    <div className="relative flex h-full flex-col bg-white">
      <div
        ref={scrollRef}
        onScroll={(event) => setSheetScroll(event.currentTarget.scrollTop)}
        className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto"
      >
        <div className="sticky top-0 z-0 h-[54%] overflow-hidden bg-tile">
          <motion.div
            ref={photoRef}
            className="absolute inset-0 origin-top"
            animate={{ scale }}
            transition={{ duration: reduceMotion ? 0 : 0.1, ease: 'linear' }}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={`${product.id}-${galleryIndex}`}
                className="absolute inset-0"
                initial={{ x: reduceMotion ? 0 : '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: reduceMotion ? 0 : '100%' }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                <img
                  src={gallery[galleryIndex]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <div className="absolute left-4 top-4 flex gap-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
            >
              <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="absolute right-4 top-4 flex gap-2">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
            >
              <Heart
                size={20}
                strokeWidth={1.75}
                fill={saved ? 'currentColor' : 'none'}
                className={saved ? 'text-brand-600' : ''}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              aria-label="Share"
              onClick={() => {
                if (navigator.share) {
                  navigator
                    .share({ title: product.name, url: window.location.href })
                    .catch(() => setToast({ message: 'Demo only.' }))
                } else {
                  setToast({ message: 'Demo only.' })
                }
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
            >
              <Share2 size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <CartButton />
          </div>

          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            {gallery.slice(0, 3).map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setGalleryIndex(i)}
                aria-label={`Photo ${i + 1}`}
                aria-pressed={galleryIndex === i}
                className={cn(
                  'h-[72px] w-14 overflow-hidden rounded-14 border-2 transition-colors duration-200 ease-smooth',
                  galleryIndex === i ? 'border-brand-600' : 'border-white/80',
                )}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
            {extraCount > 0 && (
              <span
                aria-hidden="true"
                className="flex h-[72px] w-14 items-center justify-center rounded-14 bg-white/90 text-small font-semibold text-ink-900"
              >
                +{extraCount}
              </span>
            )}
          </div>
        </div>

        <div className="relative z-10 -mt-8 rounded-t-28 bg-white shadow-[0_-8px_32px_rgba(60,35,20,0.08)]">
          <div aria-hidden="true" className="flex justify-center pt-3">
            <span className="h-1 w-10 rounded-pill bg-line" />
          </div>
          <div className="px-5 pb-24 pt-4">
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-h3 text-ink-900">{product.name}</h1>
              <button
                type="button"
                onClick={() => navigate(`/product/${product.id}/reviews`)}
                className="flex shrink-0 items-center gap-1.5 text-small font-medium text-ink-900"
              >
                <Star
                  size={16}
                  strokeWidth={1.75}
                  className="fill-brand-500 text-brand-500"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                <span className="text-ink-500">({product.reviewCount})</span>
              </button>
            </div>

            <p className="price mt-3">{formatMoney(product.price)}</p>

            <div className="mt-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 font-serif text-small font-semibold text-brand-700"
              >
                {seller?.name.charAt(0) || 'S'}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-small font-medium text-ink-900">
                  {sellerName(product.sellerId)}
                </p>
                <p className="text-caption text-ink-500">{seller?.city}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/seller/${product.sellerId}`)}
                className="shrink-0 text-small font-semibold text-brand-600"
              >
                Visit store
              </button>
            </div>

            <div className="mt-4">
              <p className={cn('text-body text-ink-700', !descOpen && 'line-clamp-2')}>
                {copy.description}
              </p>
              <button
                type="button"
                onClick={() => setDescOpen((v) => !v)}
                className="mt-1 flex items-center gap-1 text-small font-semibold text-brand-600"
              >
                {descOpen ? 'Read less' : 'Read more'}
                {descOpen ? (
                  <ChevronUp size={14} aria-hidden="true" />
                ) : (
                  <ChevronDown size={14} aria-hidden="true" />
                )}
              </button>
            </div>

            <section className="mt-6" aria-labelledby="colour-label">
              <h2 id="colour-label" className="text-small font-semibold text-ink-900">
                Colour
              </h2>
              <div className="mt-3 flex gap-3">
                {product.colours.map((c) => (
                  <Swatch
                    key={c.name}
                    colour={c}
                    selected={colour?.name === c.name}
                    onSelect={() => setColour(c)}
                  />
                ))}
              </div>
            </section>

            <section
              id="size-section"
              className={cn(
                'mt-6 rounded-16 p-2 transition-colors duration-200 ease-smooth',
                sizeError && 'bg-error/10 ring-2 ring-error',
              )}
              aria-labelledby="size-label"
            >
              <div className="flex items-center justify-between">
                <h2 id="size-label" className="text-small font-semibold text-ink-900">
                  Size
                </h2>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-small font-semibold text-brand-600"
                >
                  Size guide
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <SizeChip
                    key={s.label}
                    size={s}
                    selected={size === s.label}
                    onSelect={() => {
                      if (s.soldOut) return
                      setSize(s.label)
                      setSizeError(false)
                    }}
                  />
                ))}
              </div>
              {sizeError && (
                <p role="alert" className="mt-2 text-caption text-error">
                  Select a size
                </p>
              )}
              {product.sizes.some((s) => s.soldOut) && (
                <>
                  <p className="mt-2 text-caption text-ink-500">
                    Crossed sizes are sold out.
                  </p>
                  <button
                    type="button"
                    onClick={() => setToast({ message: 'We will notify you when it is back' })}
                    className="mt-2 min-h-11 py-2 text-small font-semibold text-brand-600"
                  >
                    Notify me
                  </button>
                </>
              )}
            </section>

            <p className="mt-5 text-small text-ink-700">
              Lagos in 2 to 3 days from ₦2,500
            </p>

            <div className="mt-5 border-t border-line">
              {[
                { id: 'details', label: 'Details', body: copy.details },
                { id: 'fabric', label: 'Fabric and care', body: copy.fabric },
              ].map((row) => (
                <div key={row.id} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={openRow === row.id}
                    onClick={() => setOpenRow(openRow === row.id ? null : row.id)}
                    className="flex w-full items-center justify-between py-4 text-left text-small font-semibold text-ink-900"
                  >
                    {row.label}
                    {openRow === row.id ? (
                      <ChevronUp size={18} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                  {openRow === row.id && (
                    <p className="pb-4 text-small text-ink-700">{row.body}</p>
                  )}
                </div>
              ))}
            </div>

            <section className="mt-6" aria-labelledby="look-label">
              <h2 id="look-label" className="flex items-center gap-2 text-h3 text-ink-900">
                <Sparkles size={18} strokeWidth={1.75} className="text-brand-500" aria-hidden="true" />
                Complete the look
              </h2>
              <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
                {related.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="w-36 shrink-0 text-left"
                  >
                    <span className="block aspect-[4/5] overflow-hidden rounded-20 bg-tile">
                      <img src={item.image} alt="" className="h-full w-full object-cover" />
                    </span>
                    <span className="mt-2 block truncate text-caption font-medium text-ink-900">
                      {item.name}
                    </span>
                    <span className="price-sm mt-0.5 block">{formatMoney(item.price)}</span>
                  </button>
                ))}
              </div>
              <Button
                variant="ghost"
                size="md"
                className="mt-3 w-full"
                onClick={() => navigate('/zuri/chat', { state: { productId: product.id } })}
              >
                Style with Zuri
              </Button>
            </section>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-line bg-white px-5 pb-5 pt-3 shadow-s3">
        <Button size="cta" glow className="w-full gap-2" onClick={handleAdd}>
          <ShoppingBag size={18} strokeWidth={1.75} aria-hidden="true" />
          Add to cart
        </Button>
      </div>

      <SizeGuide
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        onSelectSize={(label) => {
          setSize(label)
          setSizeError(false)
          setSizeGuideOpen(false)
        }}
      />

      <Toast
        open={Boolean(toast)}
        message={toast?.message}
        actionLabel={toast?.actionLabel}
        onAction={() => {
          setToast(null)
          navigate('/cart')
        }}
      />

      <AnimatePresence>
        {fly && (
          <motion.img
            src={fly.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none fixed z-[60] rounded-16 object-cover"
            initial={{
              left: fly.from.left,
              top: fly.from.top,
              width: fly.from.width,
              height: fly.from.height,
              opacity: 1,
            }}
            animate={{
              left: fly.to.left,
              top: fly.to.top,
              width: 40,
              height: 40,
              opacity: 0.85,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
