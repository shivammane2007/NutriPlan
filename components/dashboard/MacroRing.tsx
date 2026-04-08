'use client'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js'
import { useEffect, useState } from 'react'
import AnimatedNumber from '@/components/ui/AnimatedNumber'

ChartJS.register(ArcElement, Tooltip)

interface MacroRingProps {
  protein: number
  carbs: number
  fat: number
  calories: number
  targetCalories: number
}

export default function MacroRing({ protein, carbs, fat, calories, targetCalories }: MacroRingProps) {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 300)
    return () => clearTimeout(t)
  }, [])

  const isEmpty = protein === 0 && carbs === 0 && fat === 0
  const isOver = calories > targetCalories

  const data = {
    datasets: [{
      data: animated && !isEmpty
        ? [protein * 4, carbs * 4, fat * 9]
        : isEmpty
        ? [1]
        : [protein * 4, carbs * 4, fat * 9],
      backgroundColor: animated && !isEmpty
        ? ['#60A5FA', '#FB923C', '#FACC15']
        : ['#1e2430'],
      borderWidth: 0,
      borderRadius: animated && !isEmpty ? 4 : 0,
      spacing: animated && !isEmpty ? 3 : 0,
    }]
  }

  const options = {
    cutout: '74%',
    animation: { duration: 1000, easing: 'easeOutQuart' as const },
    plugins: { tooltip: { enabled: false } },
    responsive: true,
    maintainAspectRatio: true,
  }

  const pct = Math.min(Math.round((calories / targetCalories) * 100), 100)

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48 mx-auto">
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <AnimatedNumber
            value={calories}
            className="text-3xl font-bold font-display"
            style={{ color: isOver ? 'var(--accent-red)' : 'var(--text-primary)' } as React.CSSProperties}
          />
          <span className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            of {targetCalories.toLocaleString()} kcal
          </span>
          <span className="text-sm font-semibold mt-1" style={{ color: isOver ? 'var(--accent-red)' : 'var(--accent-green)' }}>
            {pct}%
          </span>
        </div>
      </div>
      {/* Macro legend */}
      <div className="flex gap-5 mt-4">
        {[
          { label: 'Protein', value: protein, color: '#60A5FA' },
          { label: 'Carbs', value: carbs, color: '#FB923C' },
          { label: 'Fat', value: fat, color: '#FACC15' },
        ].map(m => (
          <div key={m.label} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: m.color }} />
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {m.label} <strong style={{ color: 'var(--text-primary)' }}>{m.value}g</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
