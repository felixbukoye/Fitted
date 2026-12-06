import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import Chip from '../components/ui/Chip'
import Stars from '../components/ui/Stars'
import { products, reviewsByProduct } from '../data/mock'
import { formatDate } from '../lib/format'
import { cn } from '../lib/cn'

const sortChips = [
  { id: 'newest', label: 'Newest' },
  { id: 'highest', label: 'Highest' },
  { id: 'photos', label: 'With photos' },
]

export default function Reviews() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const all = reviewsByProduct[id] || []
  const [sort, setSort] = useState('newest')

  const reviews = useMemo(() => {
    const list = [...all]
    if (sort === 'highest') return list.sort((a, b) => b.rating - a.rating)
    if (sort === 'photos') return list.filter((r) => r.photos?.length)
    return list.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [all, sort])

  const rating = product?.rating ?? 4.8
  const count = product?.reviewCount ?? 320
  const fitPercent = 58

  return (
    <div className="flex flex-col gap-5 px-5 pb-10 pt-4">
      <section aria-label="Review summary" className="rounded-20 bg-surface p-5">
        <div className="flex items-start gap-5">
          <div>
            <p className="font-serif text-display tabular-nums text-ink-900">
              {rating.toFixed(1)}
            </p>
            <Stars value={rating} size={16} className="mt-1" />
            <p className="mt-1 text-caption text-ink-500">{count} reviews</p>
          </div>
          <div className="min-w-0 flex-1 pt-2">
            <div className="relative h-2 overflow-hidden rounded-pill bg-brand-100">
              <div
                className="h-full rounded-pill bg-brand-500"
                style={{ width: `${fitPercent}%` }}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 h-4 w-1 -translate-y-1/2 rounded-pill bg-ink-900"
                style={{ left: `${fitPercent}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-caption text-ink-500">
              <span>Runs small</span>
              <span className="font-semibold text-ink-900">True to size</span>
              <span>Runs large</span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Sort reviews">
        {sortChips.map((item) => (
          <Chip
            key={item.id}
            selected={sort === item.id}
            onClick={() => setSort(item.id)}
          >
            {item.label}
          </Chip>
        ))}
      </div>

      {reviews.length === 0 ? (
        <p className="py-8 text-center text-small text-ink-500">No reviews match this filter.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-20 border border-line bg-white p-4">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-small font-semibold text-brand-700"
                >
                  {review.author
                    .split(' ')
                    .map((part) => part.charAt(0))
                    .join('')
                    .slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-small font-semibold text-ink-900">{review.author}</p>
                    <p className="text-caption text-ink-500">{formatDate(review.date)}</p>
                  </div>
                  <Stars value={review.rating} className="mt-1" />
                  {review.sizeBought && (
                    <p className="mt-1 text-caption text-ink-500">
                      Bought size {review.sizeBought}
                    </p>
                  )}
                  <p className="mt-2 text-small text-ink-700">{review.body}</p>
                  {review.photos?.length > 0 && (
                    <div className="mt-3 flex gap-2">
                      {review.photos.slice(0, 3).map((src) => (
                        <img
                          key={src}
                          src={src}
                          alt=""
                          className="h-16 w-16 rounded-12 object-cover"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
