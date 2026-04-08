'use client'
import { Send, Loader2 } from 'lucide-react'
import { KeyboardEvent } from 'react'

interface ChatInputProps {
  value: string
  onChange: (v: string) => void
  onSend: (message: string) => void
  loading: boolean
}

export default function ChatInput({ value, onChange, onSend, loading }: ChatInputProps) {
  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend(value)
    }
  }

  return (
    <div className="flex gap-2 p-3 border-t" style={{ borderColor: 'var(--border)' }}>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Ask NutriBot anything..."
        disabled={loading}
        className="flex-1 rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          color: 'var(--text-primary)',
        }}
        onFocus={e => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
        onBlur={e => (e.currentTarget.style.borderColor = 'var(--border)')}
      />
      <button
        onClick={() => onSend(value)}
        disabled={!value.trim() || loading}
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 disabled:opacity-40 hover:scale-105 active:scale-95 transition-transform"
        style={{ background: 'var(--accent-green)' }}>
        {loading
          ? <Loader2 size={15} className="text-black animate-spin" />
          : <Send size={15} className="text-black" />}
      </button>
    </div>
  )
}
