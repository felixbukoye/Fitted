import { useNavigate } from 'react-router-dom'
import CategoryTile from '../components/ui/CategoryTile'
import { categories, categoryOrder } from '../data/mock'

export default function Categories() {
  const navigate = useNavigate()

  const ordered = categoryOrder
    .map((label) => categories.find((c) => c.label === label))
    .filter(Boolean)

  return (
    <div className="flex min-h-full flex-col">
      <div className="flex-1 px-5 pb-8 pt-4">
        <ul className="grid grid-cols-3 gap-x-3 gap-y-6 justify-items-center">
          {ordered.map((category) => (
            <li key={category.id}>
              <CategoryTile
                size="lg"
                label={category.label}
                image={category.image}
                onClick={() =>
                  navigate(`/shop?category=${encodeURIComponent(category.label)}`)
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
