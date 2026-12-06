import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { naira, outfits, products } from '../data/catalog'
import { useStore } from '../store'
import { OutfitCard } from '../components/OutfitCard'
import { BudgetBar } from '../components/BudgetBar'

type Msg =
  | { id: number; from: 'user'; text: string }
  | { id: number; from: 'zuri'; text: string; outfitId?: string }

const quickAsks = [
  'Plan my weekend look',
  'Outfit under ₦40,000',
  'What goes with my blazer?',
]

function zuriReply(text: string, spent: number, budget: number): Msg {
  const t = text.toLowerCase()
  if (t.includes('40,000') || t.includes('budget') || t.includes('under')) {
    const cheap = products
      .filter((p) => p.price <= 40000)
      .sort((a, b) => b.price - a.price)
    const pick = cheap[0]
    return {
      id: Date.now(),
      from: 'zuri',
      text: `The ${pick.name.toLowerCase()} lands at ${naira(pick.price)}. That leaves room in your budget.`,
    }
  }
  if (t.includes('blazer')) {
    return {
      id: Date.now(),
      from: 'zuri',
      text: 'Pair it with the straight leg jeans and block heels. Clean and easy.',
      outfitId: 'out-3',
    }
  }
  if (t.includes('weekend') || t.includes('market')) {
    return { id: Date.now(), from: 'zuri', text: 'Soft knit, easy jeans, white sneakers. Done.', outfitId: 'out-2' }
  }
  if (spent > budget) {
    return { id: Date.now(), from: 'zuri', text: 'Your bag is over budget. Drop the tote and you are back under.' }
  }
  return { id: Date.now(), from: 'zuri', text: 'Try the Friday dinner look. The blazer does the heavy lifting.', outfitId: 'out-1' }
}

export function Zuri() {
  const { subtotal, budget } = useStore()
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      id: 1,
      from: 'zuri',
      text: 'Hi, I am Zuri. Tell me where you are going and I will build the look.',
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [msgs, typing])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const send = (text: string) => {
    const value = text.trim()
    if (!value || typing) return
    setMsgs((m) => [...m, { id: Date.now(), from: 'user', text: value }])
    setInput('')
    setTyping(true)
    const t1 = window.setTimeout(() => {
      setTyping(false)
      setMsgs((m) => [...m, zuriReply(value, subtotal, budget)])
    }, 900)
    timers.current.push(t1)
  }

  return (
    <div className="screen">
      <header className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            aria-hidden="true"
            style={{
              width: 40,
              height: 40,
              borderRadius: '999px',
              background: 'linear-gradient(135deg, var(--brand-500), var(--brand-600))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            <Sparkles size={20} strokeWidth={1.75} />
          </span>
          <div>
            <h1 className="t-title">Zuri</h1>
          </div>
        </div>
      </header>

      <div className="scroll" style={{ paddingBottom: 12 }}>
        <BudgetBar spent={subtotal} budget={budget} label="In your bag" />

        <div className="chat" style={{ marginTop: 20 }} role="log" aria-live="polite" aria-label="Chat with Zuri">
          {msgs.map((m) =>
            m.from === 'user' ? (
              <div key={m.id} className="bubble bubble--user">
                {m.text}
              </div>
            ) : (
              <div key={m.id} style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start', maxWidth: '100%' }}>
                <div className="bubble bubble--zuri">
                  <span className="bubble__avatar" aria-hidden="true">
                    <Sparkles size={12} strokeWidth={2} />
                  </span>
                  <span>{m.text}</span>
                </div>
                {m.outfitId && (
                  <div style={{ width: 260, marginLeft: 36 }}>
                    <OutfitCard outfit={outfits.find((o) => o.id === m.outfitId)!} />
                  </div>
                )}
              </div>
            ),
          )}
          {typing && (
            <div className="bubble bubble--zuri" aria-label="Zuri is typing">
              <span className="bubble__avatar" aria-hidden="true">
                <Sparkles size={12} strokeWidth={2} />
              </span>
              <span className="typing" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="chip-row" style={{ marginTop: 8 }}>
          {quickAsks.map((q) => (
            <button key={q} className="chip" onClick={() => send(q)}>
              {q}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        style={{
          display: 'flex',
          gap: 12,
          padding: '12px 20px 16px',
          background: 'var(--surface)',
        }}
      >
        <input
          className="field__input"
          style={{ height: 48, borderRadius: 999 }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Zuri anything"
          aria-label="Message Zuri"
        />
        <button
          type="submit"
          className="icon-btn"
          aria-label="Send message"
          style={{ background: 'var(--brand-600)', color: '#fff', width: 48, height: 48 }}
          disabled={!input.trim()}
        >
          <Send size={20} strokeWidth={1.75} />
        </button>
      </form>
    </div>
  )
}
