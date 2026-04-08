'use client'
import { useEffect, useState } from 'react'
import AnimatedNumber from '@/components/ui/AnimatedNumber'

interface CalorieCardProps {
  label: string
  value: number
  target: number
  unit: string
  color: string
  icon: string
}

export default function CalorieCard({ label, value, target, unit, color, icon }: CalorieCardProps) {
  const [width, setWidth] = useState(0)
  const pct = Math.min((value / target) * 100, 100)
  const isOver = value > target

  useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 200)
    return () => clearTimeout(t)
  }, [pct])

  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{label}</span>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full" style={{
          background: isOver ? 'var(--accent-red-dim)' : 'var(--accent-green-dim)',
          color: isOver ? 'var(--accent-red)' : 'var(--accent-green)',
        }}>
          {pct.toFixed(0)}%
        </span>
      </div>
      <div>
        <AnimatedNumber
          value={value}
          suffix={unit}
          className="text-2xl font-bold font-display"
          style={{ color: isOver ? 'var(--accent-red)' : 'var(--text-primary)' } as React.CSSProperties}
        />
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>of {target}{unit} goal</p>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${width}%`, background: isOver ? 'var(--accent-red)' : color }} />
      </div>
    </div>
  )
}
