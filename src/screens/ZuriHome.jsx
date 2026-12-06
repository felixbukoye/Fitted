import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import ZuriAvatar from '../components/ZuriAvatar'
import { formatMoney } from '../lib/format'
import {
  BUDGET_MAX,
  BUDGET_MIN,
  BUDGET_STEP,
  buildOutfitMessage,
  occasions,
  quickPrompts,
} from '../lib/zuri'
import { useStore } from '../store/StoreContext'
import { cn } from '../lib/cn'

export default function ZuriHome() {
  const navigate = useNavigate()
  const { looks } = useStore()
  const [occasion, setOccasion] = useState('')
  const [budget, setBudget] = useState(80000)
  const [draft, setDraft] = useState('')

  function openChat(message) {
    navigate('/zuri/chat', { state: { initialMessage: message } })
  }

  function handleBuild() {
    if (!occasion) return
    openChat(buildOutfitMessage(occasion, budget))
  }

  function handleAsk(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setDraft('')
    openChat(text)
  }

  const recent = looks.slice(0, 4)

  return (
    <div className="relative flex min-h-full flex-col">
      <div className="flex-1 px-5 pb-4 pt-8">
        <div className="flex flex-col items-center text-center">
          <ZuriAvatar size="lg" />
          <h1 className="mt-4 font-serif text-title text-ink-900">
            What are you dressing for?
          </h1>
        </div>

        <section aria-labelledby="occasion-heading" className="mt-7">
          <h2 id="occasion-heading" className="sr-only">
            Occasion
          </h2>
          <div className="flex flex-nowrap justify-start gap-2 overflow-x-auto no-scrollbar -mx-5 px-5">
            {occasions.map((item) => (
              <Chip
                key={item}
                selected={occasion === item}
                onClick={() => setOccasion(item)}
              >
                {item}
              </Chip>
            ))}
          </div>
        </section>

        <section aria-labelledby="budget-heading" className="mt-7">
          <div className="flex items-center justify-between gap-3">
            <label
              id="budget-heading"
              htmlFor="zuri-budget"
              className="text-small font-semibold text-ink-900"
            >
              Budget
            </label>
            <span className="rounded-pill bg-ink-900 px-3 py-1 text-caption font-semibold tabular-nums text-white">
              {formatMoney(budget)}
            </span>
          </div>
          <input
            id="zuri-budget"
            type="range"
            min={BUDGET_MIN}
            max={BUDGET_MAX}
            step={BUDGET_STEP}
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            aria-valuetext={formatMoney(budget)}
            aria-valuemin={BUDGET_MIN}
            aria-valuemax={BUDGET_MAX}
            className="mt-3 h-2 w-full accent-brand-500"
          />
          <div className="mt-1 flex justify-between text-caption tabular-nums text-ink-500">
            <span>{formatMoney(BUDGET_MIN)}</span>
            <span>{formatMoney(BUDGET_MAX)}</span>
          </div>
        </section>

        <section aria-labelledby="prompts-heading" className="mt-7">
          <h2 id="prompts-heading" className="text-h3 text-ink-900">
            Try asking
          </h2>
          <div className="mt-3 flex flex-col gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => openChat(prompt)}
                className="rounded-20 border border-line bg-white p-4 text-left text-small text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
              >
                {prompt}
              </button>
            ))}
            <button
              type="button"
              onClick={() => openChat('What should I wear for a date night under ₦120,000?')}
              className="rounded-20 border border-line bg-white p-4 text-left text-small text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
            >
              What should I wear for a date night?
            </button>
          </div>
        </section>

        {recent.length > 0 && (
          <section aria-labelledby="recent-heading" className="mt-7">
            <h2 id="recent-heading" className="text-h3 text-ink-900">
              Recent looks
            </h2>
            <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
              {recent.map((look) => (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => navigate(`/look/${look.id}`)}
                  className="w-36 shrink-0 rounded-20 border border-line bg-white p-2 text-left shadow-s1"
                >
                  <span className="block aspect-square overflow-hidden rounded-16 bg-tile">
                    <span className="grid h-full w-full grid-cols-2 gap-0.5">
                      {look.items.slice(0, 4).map((item, i) => (
                        <img
                          key={i}
                          src={item.image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ))}
                    </span>
                  </span>
                  <span className="mt-2 block truncate text-caption font-medium text-ink-900">
                    {look.name}
                  </span>
                  <span className="text-caption tabular-nums text-ink-500">
                    {formatMoney(look.total)}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="sticky bottom-0 z-20 border-t border-line bg-white/95 px-5 pb-4 pt-3 backdrop-blur">
        {occasion && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="mb-3"
          >
            <Button size="cta" glow className="w-full" onClick={handleBuild}>
              Build my outfit
            </Button>
          </motion.div>
        )}
        <form
          onSubmit={handleAsk}
          className="flex h-[52px] items-center gap-2 rounded-pill border border-line bg-white px-2 pl-4 shadow-s1"
        >
          <label htmlFor="zuri-ask" className="sr-only">
            Ask Zuri anything
          </label>
          <input
            id="zuri-ask"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask Zuri anything"
            className="h-full min-w-0 flex-1 bg-transparent text-body text-ink-900 outline-none placeholder:text-ink-500"
          />
          <button
            type="submit"
            aria-label="Send"
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-smooth active:scale-95',
              draft.trim() ? 'bg-brand-600 text-white' : 'bg-surface text-ink-400',
            )}
          >
            <Send size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  )
}
