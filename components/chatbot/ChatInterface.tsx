'use client'
import { useState, useRef, useEffect } from 'react'
import { Bot, Sparkles, X } from 'lucide-react'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import { ChatMessage as MessageType, UserContext } from '@/types'

const QUICK_PROMPTS = [
  "📊 Analyze my today's macros",
  "🍽️ Generate a meal plan for tomorrow",
  "💪 High-protein breakfast ideas",
  "⚠️ Am I missing any nutrients?",
  "🛒 Create a weekly grocery list",
]

interface ChatInterfaceProps {
  userContext: UserContext
}

export default function ChatInterface({ userContext }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<MessageType[]>([
    {
      role: 'assistant',
      content: `Hey ${userContext?.name?.split(' ')[0] || 'there'}! 👋 I'm NutriBot, your personal nutrition coach.\n\nI can see you're ${userContext?.calories || 0} kcal into your ${userContext?.targetCalories || 2000} kcal day. Want me to analyze your progress or suggest what to eat next?`,
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (content: string) => {
    if (!content.trim() || loading) return
    const userMsg: MessageType = { role: 'user', content }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
          userContext,
        }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.message || 'Sorry, something went wrong!' }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'I ran into an issue. Please try again! 🙏' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Floating trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-200 no-print"
        style={{
          background: 'linear-gradient(135deg, var(--accent-green), #22C55E)',
          boxShadow: '0 0 24px rgba(74,222,128,0.4)',
        }}
        aria-label="Open NutriBot">
        <Sparkles size={22} className="text-black" />
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col overflow-hidden rounded-2xl animate-slide-up no-print"
          style={{
            width: '380px',
            height: '560px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
          }}>
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b flex-shrink-0" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--accent-green-dim)', border: '1px solid var(--border-glow)' }}>
              <Bot size={18} style={{ color: 'var(--accent-green)' }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>NutriBot</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full animate-ping-soft" style={{ background: 'var(--accent-green)' }} />
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>AI Nutrition Coach · Online</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="transition-colors" style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <ChatMessage key={i} message={msg} />
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5"
                  style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                  {[0, 1, 2].map(i => (
                    <span key={i} className="w-1.5 h-1.5 rounded-full animate-bounce"
                      style={{ background: 'var(--accent-green)', animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts (only on first message) */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
              {QUICK_PROMPTS.map(p => (
                <button key={p} onClick={() => sendMessage(p)}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full transition-all whitespace-nowrap"
                  style={{ border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-green)'; e.currentTarget.style.color = 'var(--accent-green)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}>
                  {p}
                </button>
              ))}
            </div>
          )}

          <ChatInput value={input} onChange={setInput} onSend={sendMessage} loading={loading} />
        </div>
      )}
    </>
  )
}
