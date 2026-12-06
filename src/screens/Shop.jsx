import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CategoryTile from '../components/ui/CategoryTile'
import SearchPill from '../components/ui/SearchPill'
import UnderlineTabs from '../components/ui/UnderlineTabs'
import { categories, categoryOrder } from '../data/mock'

const audienceTabs = [
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'kids', label: 'Kids' },
]

export default function Shop() {
  const navigate = useNavigate()
  const [audience, setAudience] = useState('women')

  const ordered = categoryOrder
    .map((label) => categories.find((c) => c.label === label))
    .filter(Boolean)

  return (
    <div className="flex flex-col gap-6 px-5 pb-8 pt-6">
      <h1 className="font-serif text-title text-ink-900">Shop</h1>

      <SearchPill
        placeholder="Search products"
        onClick={() => navigate('/search')}
      />

      <UnderlineTabs items={audienceTabs} activeId={audience} onChange={setAudience} />

      <div>
        <h2 className="text-h3 text-ink-900">Browse categories</h2>
        <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-5 justify-items-center">
          {ordered.map((category) => (
            <CategoryTile
              key={category.id}
              size="lg"
              label={category.label}
              image={category.image}
              onClick={() =>
                navigate(`/products?category=${encodeURIComponent(category.label)}`)
              }
            />
          ))}
        </div>
      </div>
    </div>
  )
}
