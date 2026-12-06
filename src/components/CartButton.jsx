import { ShoppingBag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/StoreContext'

export default function CartButton({ className }) {
  const navigate = useNavigate()
  const { cart } = useStore()
  const count = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <button
      type="button"
      data-cart-target
      aria-label={`Cart, ${count} items`}
      onClick={() => navigate('/cart')}
      className={
        className ||
        'relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]'
      }
    >
      <ShoppingBag size={20} strokeWidth={1.75} aria-hidden="true" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-pill bg-brand-600 px-1 text-[10px] font-semibold tabular-nums text-white">
          {count}
        </span>
      )}
    </button>
  )
}
