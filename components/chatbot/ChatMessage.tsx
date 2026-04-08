import { ChatMessage as MessageType } from '@/types'
import clsx from 'clsx'

interface ChatMessageProps {
  message: MessageType
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div className={clsx('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={clsx(
          'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap',
          isUser ? 'rounded-br-sm font-medium' : 'rounded-bl-sm'
        )}
        style={{
          background: isUser ? 'var(--accent-green)' : 'var(--bg-secondary)',
          color: isUser ? '#080B0F' : 'var(--text-primary)',
          border: isUser ? 'none' : '1px solid var(--border)',
        }}>
        {message.content}
      </div>
    </div>
  )
}
