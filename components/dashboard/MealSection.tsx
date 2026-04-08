'use client'
import { useState } from 'react'
import { ChevronDown, Plus, X } from 'lucide-react'
import clsx from 'clsx'
import { FoodEntry } from '@/types'

interface MealSectionProps {
  mealKey: string
  label: string
  icon: string
  entries: FoodEntry[]
  onRemove: (id: string) => void
  onAdd: () => void
  defaultOpen?: boolean
}

export default function MealSection({ mealKey, label, icon, entries, onRemove, onAdd, defaultOpen = true }: MealSectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const total = entries.reduce((s, e) => s + e.cal, 0)

  return (
    <div className="glass-card overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-4 transition-colors hover:bg-[var(--bg-card-hover)]"
        onClick={() => setOpen(!open)}>
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <div className="text-left">
            <p className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>{label}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {entries.length} item{entries.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold font-display" style={{ color: 'var(--accent-green)' }}>
            {Math.round(total)} kcal
          </span>
          <ChevronDown size={16} style={{ color: 'var(--text-muted)' }}
            className={clsx('transition-transform duration-200', open && 'rotate-180')} />
        </div>
      </button>

      {open && (
        <div className="border-t" style={{ borderColor: 'var(--border)' }}>
          {entries.length === 0 ? (
            <div className="p-6 text-center">
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Nothing logged yet</p>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {entries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between px-4 py-3 hover:bg-[var(--bg-card-hover)] transition-colors">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{entry.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{entry.amount}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <span style={{ color: '#60A5FA' }}>P: {entry.protein}g</span>
                      <span style={{ color: '#FB923C' }}>C: {entry.carbs}g</span>
                      <span style={{ color: '#FACC15' }}>F: {entry.fat}g</span>
                    </div>
                    <span className="text-sm font-semibold w-16 text-right" style={{ color: 'var(--text-primary)' }}>
                      {entry.cal} kcal
                    </span>
                    <button onClick={() => onRemove(entry.id)}
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-all hover:scale-110"
                      style={{ color: 'var(--text-muted)' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-red)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="px-4 py-3 border-t" style={{ borderColor: 'var(--border)' }}>
            <button onClick={onAdd}
              className="flex items-center gap-2 text-sm font-medium transition-colors"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-green)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              <Plus size={15} /> Add food to {label.toLowerCase()}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
