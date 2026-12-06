import { naira, productById } from '../data/catalog'
import type { Outfit } from '../data/catalog'
import { useStore } from '../store'
import { useNav } from '../nav'

export function OutfitCard({ outfit, full = false }: { outfit: Outfit; full?: boolean }) {
  const items = outfit.itemIds.map(productById)
  const total = items.reduce((n, p) => n + p.price, 0)
  const { addToCart, showToast } = useStore()
  const { push } = useNav()

  const addLook = () => {
    items.forEach((p) => {
      const size = p.sizes.find((s) => !s.soldOut)?.label ?? 'One size'
      addToCart(p.id, size, p.colors[0].name)
    })
    showToast('Look added to bag', { actionLabel: 'View bag', action: () => push({ name: 'checkout' }) })
  }

  return (
    <article className={`outfit-card${full ? ' outfit-card--full' : ''}`}>
      <div className="collage" aria-hidden="true">
        {items.map((p) => (
          <img key={p.id} src={p.image} alt="" loading="lazy" />
        ))}
      </div>
      <div>
        <h3 className="outfit-card__name t-h3">{outfit.name}</h3>
        <p className="outfit-card__meta">
          {items.length} items, {naira(total)}
        </p>
      </div>
      <div className="outfit-card__footer" style={{ justifyContent: 'flex-end' }}>
        <button className="btn btn--primary btn--sm" onClick={addLook}>
          Add the look
        </button>
      </div>
    </article>
  )
}
