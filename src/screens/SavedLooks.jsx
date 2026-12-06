import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState'
import OutfitCard from '../components/ui/OutfitCard'
import { useStore } from '../store/StoreContext'

export default function SavedLooks() {
  const navigate = useNavigate()
  const { savedLooks } = useStore()

  if (savedLooks.length === 0) {
    return (
      <div className="flex min-h-full flex-col justify-center px-5">
        <EmptyState
          icon={Sparkles}
          message="No saved looks yet."
          actionLabel="Ask Zuri"
          onAction={() => navigate('/zuri')}
        />
      </div>
    )
  }

  return (
    <div className="px-5 pb-6 pt-2">
      <ul className="grid grid-cols-2 gap-3">
        {savedLooks.map((look) => (
          <li key={look.id}>
            <OutfitCard
              look={look}
              onOpen={() => navigate(`/look/${look.id}`)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
