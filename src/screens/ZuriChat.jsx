import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, Send, Settings } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Chip from '../components/ui/Chip'
import OutfitCard from '../components/ui/OutfitCard'
import SizeGuide from './SizeGuide'
import ZuriAvatar from '../components/ZuriAvatar'
import { TypingIndicator, UserBubble, ZuriBubble } from '../components/ui/ChatBubbles'
import { products } from '../data/mock'
import { formatMoney } from '../lib/format'
import { matchZuriReply, productContextReply } from '../lib/zuri'
import { useStore } from '../store/StoreContext'
import { cn } from '../lib/cn'

let messageSeq = 0
const nextId = () => `m-${++messageSeq}-${Date.now()}`

function CompactProductCard({ product, reason, onOpen }) {
  return (
    <div className="w-32 shrink-0">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${product.name}, ${formatMoney(product.price)}`}
        className="block w-full"
      >
        <span className="block aspect-[4/5] overflow-hidden rounded-20 bg-tile">
          <img src={product.image} alt="" className="h-full w-full object-cover p-[10%]" />
        </span>
        <span className="mt-2 block truncate text-caption font-medium text-ink-900">
          {product.name}
        </span>
        <span className="price-sm mt-0.5 block">{formatMoney(product.price)}</span>
      </button>
      {reason && <p className="mt-1 text-caption text-ink-500">{reason}</p>}
    </div>
  )
}

function SizeAnswerCard({ size, onUse, onSeeGuide }) {
  const [used, setUsed] = useState(false)
  const short = size.replace('UK ', '')

  return (
    <div className="w-full max-w-[280px] rounded-20 bg-surface p-4">
      <p className="text-small text-ink-700">
        Size {short}. It runs true to size. The bust fits slightly close, so size up if you are
        between sizes.
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <Button
          size="sm"
          className="w-full"
          disabled={used}
          onClick={() => {
            onUse(size)
            setUsed(true)
          }}
        >
          {used ? `Size ${short} selected` : `Use size ${short}`}
        </Button>
        <button
          type="button"
          onClick={onSeeGuide}
          className="text-small font-semibold text-brand-600"
        >
          See size guide
        </button>
      </div>
    </div>
  )
}

function ZuriBlocks({ blocks, onOpenLook, onOpenProduct, onChip, onUseSize, onSeeGuide }) {
  return (
    <div className="flex flex-col gap-3">
      {blocks.map((block, index) => {
        if (block.type === 'text') {
          return <ZuriBubble key={index}>{block.text}</ZuriBubble>
        }
        if (block.type === 'look') {
          return (
            <div key={index} className="flex justify-start pl-8">
              <div className="w-[240px] max-w-full">
                <OutfitCard
                  look={block.look}
                  actionLabel="View look"
                  onOpen={() => onOpenLook(block.look)}
                  onAdd={() => onOpenLook(block.look)}
                />
              </div>
            </div>
          )
        }
        if (block.type === 'products') {
          return (
            <div key={index} className="flex justify-start pl-8">
              <div className="no-scrollbar flex max-w-full gap-3 overflow-x-auto pb-1">
                {block.products.map((product) => (
                  <CompactProductCard
                    key={product.id}
                    product={product}
                    reason={block.reasons?.[product.id]}
                    onOpen={() => onOpenProduct(product)}
                  />
                ))}
              </div>
            </div>
          )
        }
        if (block.type === 'size') {
          return (
            <div key={index} className="flex justify-start pl-8">
              <SizeAnswerCard size={block.size} onUse={onUseSize} onSeeGuide={onSeeGuide} />
            </div>
          )
        }
        if (block.type === 'chips') {
          return (
            <div key={index} className="flex flex-wrap justify-start gap-2 pl-8">
              {block.options.map((option) => (
                <Chip key={option} onClick={() => onChip(option)}>
                  {option}
                </Chip>
              ))}
            </div>
          )
        }
        return null
      })}
    </div>
  )
}

export default function ZuriChat() {
  const navigate = useNavigate()
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const { zuriConversation, looks, currentLook, user, update } = useStore()

  const [messages, setMessages] = useState(zuriConversation)
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)

  const startedRef = useRef(false)
  const busyRef = useRef(false)
  const bottomRef = useRef(null)
  const timersRef = useRef([])
  const messagesRef = useRef(messages)
  messagesRef.current = messages

  const lastLook =
    [...messages]
      .reverse()
      .find((m) => m.from === 'zuri' && m.blocks?.some((b) => b.type === 'look'))
      ?.blocks.find((b) => b.type === 'look')?.look || currentLook

  useEffect(() => {
    const timers = timersRef.current
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [messages, typing, reduceMotion])

  function persist(next) {
    messagesRef.current = next
    setMessages(next)
    update({ zuriConversation: next })
  }

  function applyLook(look) {
    if (!look) return
    update({
      currentLook: look,
      looks: [look, ...looks.filter((l) => l.id !== look.id)],
    })
  }

  function scheduleReply(reply, baseMessages) {
    setTyping(true)
    busyRef.current = true
    const timer = window.setTimeout(() => {
      const zuriMsg = { id: nextId(), from: 'zuri', blocks: reply.blocks }
      const lookBlock = reply.blocks.find((b) => b.type === 'look')
      if (lookBlock) applyLook(lookBlock.look)
      const final = [...baseMessages, zuriMsg]
      setTyping(false)
      busyRef.current = false
      persist(final)
    }, 1200)
    timersRef.current.push(timer)
  }

  function runExchange(userText, reply) {
    if (busyRef.current) return
    const userMsg = { id: nextId(), from: 'user', text: userText }
    const withUser = [...messagesRef.current, userMsg]
    persist(withUser)
    scheduleReply(reply, withUser)
  }

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    const state = location.state

    if (state?.productId) {
      const product = products.find((p) => p.id === state.productId)
      if (product) {
        const reply = productContextReply(product)
        const userMsg = {
          id: nextId(),
          from: 'user',
          text: `What goes with ${product.name}?`,
        }
        const withUser = [userMsg]
        persist(withUser)
        scheduleReply(reply, withUser)
        return
      }
    }

    if (state?.initialMessage) {
      const reply = matchZuriReply(state.initialMessage, { lastLook: null })
      runExchange(state.initialMessage, reply)
    }
  }, [location.state])

  function handleSend(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || busyRef.current) return
    setDraft('')
    const reply = matchZuriReply(text, { lastLook })
    runExchange(text, reply)
  }

  function handleChip(option) {
    if (busyRef.current) return
    const reply = matchZuriReply(option, { lastLook })
    runExchange(option, reply)
  }

  function handleUseSize(size) {
    update({
      user: {
        ...user,
        sizes: { ...user.sizes, dress: size },
      },
    })
  }

  return (
    <div className="flex h-full flex-col bg-surface">
      <header className="relative z-10 flex h-16 shrink-0 items-center justify-between gap-3 bg-white px-4 shadow-s1">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
        >
          <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <div className="flex min-w-0 items-center gap-2">
          <ZuriAvatar size="md" />
          <span className="truncate text-h3 text-ink-900">Zuri</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('/profile/style')}
          aria-label="Zuri settings"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink-900 shadow-s1 transition-transform duration-200 ease-smooth active:scale-[0.98]"
        >
          <Settings size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </header>

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 && !typing && (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <ZuriAvatar size="lg" />
            <p className="text-body text-ink-700">
              Ask me about outfits, sizes or what goes with something you like.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {messages.map((message) =>
            message.from === 'user' ? (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0.15 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <UserBubble>{message.text}</UserBubble>
              </motion.div>
            ) : (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0.15 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <ZuriBlocks
                  blocks={message.blocks || []}
                  onOpenLook={(look) => navigate(`/look/${look.id}`)}
                  onOpenProduct={(product) => navigate(`/product/${product.id}`)}
                  onChip={handleChip}
                  onUseSize={handleUseSize}
                  onSeeGuide={() => setSizeGuideOpen(true)}
                />
              </motion.div>
            ),
          )}
          {typing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
            >
              <TypingIndicator />
            </motion.div>
          )}
        </div>
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="z-20 shrink-0 border-t border-line bg-white px-4 pb-5 pt-3">
        <div className="flex h-[52px] items-center gap-2 rounded-pill border border-line bg-white px-2 pl-4 shadow-s1">
          <label htmlFor="chat-input" className="sr-only">
            Message Zuri
          </label>
          <input
            id="chat-input"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask Zuri anything"
            className="h-full min-w-0 flex-1 bg-transparent text-body text-ink-900 outline-none placeholder:text-ink-500"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={!draft.trim() || typing}
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-smooth active:scale-95 disabled:opacity-40',
              draft.trim() ? 'bg-brand-600 text-white' : 'bg-surface text-ink-400',
            )}
          >
            <Send size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </form>

      <SizeGuide
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        onSelectSize={(size) => {
          handleUseSize(size)
          setSizeGuideOpen(false)
        }}
      />
    </div>
  )
}
