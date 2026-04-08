'use client'
import { useState, useRef, useEffect } from 'react'
import { Bot, Sparkles, Send, Loader2, Calendar, ChevronDown } from 'lucide-react'
import ChatMessage from '@/components/chatbot/ChatMessage'
import { ChatMessage as MessageType } from '@/types'

const QUICK_PROMPTS = [
  { icon: '📊', text: 'Analyze my nutrition gaps' },
  { icon: '🍽️', text: 'Generate a 7-day meal plan for weight loss' },
  { icon: '💪', text: 'High-protein meal ideas under 500 calories' },
  { icon: '🛒', text: 'Build me a weekly grocery list' },
  { icon: '⚠️', text: 'What nutrients am I likely deficient in?' },
  { icon: '🌙', text: 'Best foods to eat before bed for muscle recovery' },
]

const GOAL_OPTIONS = ['Lose Weight', 'Build Muscle', 'Maintain', 'Eat Healthier']
const RESTRICTION_OPTIONS = ['None', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto']
const DAY_OPTIONS = ['3 days', '5 days', '7 days']

const USER_CONTEXT = {
  name: 'Alex Johnson', goal: 'maintain', calories: 1240, protein: 94, carbs: 148, fat: 42, targetCalories: 2000, streak: 23,
}

export default function AICoachPage() {
  const [messages, setMessages] = useState<MessageType[]>([
    { role: 'assistant', content: `Hey Alex! 👋 I'm NutriBot, your personal AI nutrition coach.\n\nI have full access to your nutrition data and can help you with:\n• 🍽️ Generating personalized meal plans\n• 📊 Analyzing your macro gaps\n• 💡 Suggesting what to eat next\n• 🛒 Building grocery lists\n\nWhat can I help you with today?` }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showGenerator, setShowGenerator] = useState(false)
  const [genGoal, setGenGoal] = useState('Lose Weight')
  const [genRestriction, setGenRestriction] = useState('None')
  const [genDays, setGenDays] = useState('7 days')
  const [generating, setGenerating] = useState(false)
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
        body: JSON.stringify({ messages: newMessages.map(m => ({ role: m.role, content: m.content })), userContext: USER_CONTEXT }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.message }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Oops! Something went wrong. Please try again. 🙏' }])
    } finally {
      setLoading(false)
    }
  }

  const generateMealPlan = async () => {
    setShowGenerator(false)
    setGenerating(true)
    const prompt = `Generate a complete ${genDays} meal plan for me. My goal is: ${genGoal}. Dietary restrictions: ${genRestriction}. Please format each day clearly with Breakfast, Lunch, Dinner, and Snack, including calories and macros for each meal, and a daily total.`
    await sendMessage(prompt)
    setGenerating(false)
  }

  return (
    <div className="flex flex-col h-screen" style={{ maxHeight: 'calc(100vh - 0px)' }}>
      {/* Header */}
      <div className="p-6 border-b flex-shrink-0" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--accent-green-dim)', border: '1px solid var(--border-glow)' }}>
              <Bot size={20} style={{ color: 'var(--accent-green)' }} />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>NutriBot AI Coach</h1>
              <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span className="w-1.5 h-1.5 rounded-full animate-ping-soft" style={{ background: 'var(--accent-green)' }} />
                Powered by Claude · Personalized to your nutrition data
              </div>
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setShowGenerator(!showGenerator)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{ background: 'var(--accent-green)', color: '#080B0F' }}>
              <Calendar size={15} /> Generate Meal Plan <ChevronDown size={14} className={showGenerator ? 'rotate-180' : ''} style={{ transition: 'transform 0.2s' }} />
            </button>

            {showGenerator && (
              <div className="absolute right-0 top-full mt-2 z-20 w-72 rounded-2xl p-5 animate-scale-in"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: '0 16px 48px rgba(0,0,0,0.3)' }}>
                <h4 className="text-sm font-semibold font-display mb-4" style={{ color: 'var(--text-primary)' }}>⚡ AI Meal Plan Generator</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs mb-1 block" style={{ color: 'var(--text-muted)' }}>Goal</label>
                    <select className="np-input" value={genGoal} onChange={e => setGenGoal(e.target.value)}
                      style={{ background: 'var(--bg-secondary)' }}>
                      {GOAL_OPTIONS.map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs mb-1 block" style={{ color: 'var(--text-muted)' }}>Dietary Restrictions</label>
                    <select className="np-input" value={genRestriction} onChange={e => setGenRestriction(e.target.value)}
                      style={{ background: 'var(--bg-secondary)' }}>
                      {RESTRICTION_OPTIONS.map(r => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs mb-1 block" style={{ color: 'var(--text-muted)' }}>Duration</label>
                    <div className="flex gap-2">
                      {DAY_OPTIONS.map(d => (
                        <button key={d} onClick={() => setGenDays(d)}
                          className="flex-1 py-2 rounded-lg text-xs font-medium transition-all"
                          style={{
                            background: genDays === d ? 'var(--accent-green)' : 'var(--bg-secondary)',
                            color: genDays === d ? '#080B0F' : 'var(--text-secondary)',
                            border: `1px solid ${genDays === d ? 'var(--accent-green)' : 'var(--border)'}`,
                          }}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button onClick={generateMealPlan} disabled={generating}
                    className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
                    {generating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    Generate Plan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => <ChatMessage key={i} message={msg} />)}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center"
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
              <Bot size={14} style={{ color: 'var(--accent-green)' }} />
              <div className="flex gap-1 ml-1">
                {[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent-green)', animationDelay: `${i*0.15}s` }} />)}
              </div>
              <span className="text-xs ml-1" style={{ color: 'var(--text-muted)' }}>NutriBot is thinking...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {messages.length < 3 && (
        <div className="px-6 pb-3 flex-shrink-0">
          <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>Quick actions:</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map(p => (
              <button key={p.text} onClick={() => sendMessage(`${p.icon} ${p.text}`)}
                className="text-xs px-3 py-1.5 rounded-full transition-all"
                style={{ border: '1px solid var(--border)', color: 'var(--text-secondary)', background: 'var(--bg-card)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-green)'; e.currentTarget.style.color = 'var(--accent-green)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}>
                {p.icon} {p.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex-shrink-0 p-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="flex gap-3">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
            placeholder="Ask NutriBot anything about your nutrition..."
            className="flex-1 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
            onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
            onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')} />
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading}
            className="px-5 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all disabled:opacity-40 hover:opacity-90 active:scale-95"
            style={{ background: 'var(--accent-green)', color: '#080B0F' }}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </button>
        </div>
      </div>
    </div>
  )
}
