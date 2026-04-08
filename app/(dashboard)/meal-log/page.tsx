'use client'
import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, Download, Camera, Printer, Search, Plus, X } from 'lucide-react'
import { FOOD_DB } from '@/lib/nutrition'
import { FoodEntry, Meal } from '@/types'

const INITIAL_MEALS: Meal[] = [
  { key: 'breakfast', label: 'Breakfast', icon: '🌅', entries: [
    { id: 'b1', name: 'Greek Yogurt', amount: '170g', cal: 100, protein: 17, carbs: 6, fat: 0.7, fiber: 0 },
    { id: 'b2', name: 'Oatmeal', amount: '1 cup', cal: 154, protein: 5.4, carbs: 28, fat: 2.6, fiber: 4 },
  ]},
  { key: 'lunch', label: 'Lunch', icon: '☀️', entries: [
    { id: 'l1', name: 'Grilled Chicken', amount: '150g', cal: 248, protein: 46, carbs: 0, fat: 5.4, fiber: 0 },
    { id: 'l2', name: 'Brown Rice', amount: '1 cup', cal: 216, protein: 5, carbs: 45, fat: 1.8, fiber: 3.5 },
  ]},
  { key: 'dinner', label: 'Dinner', icon: '🌙', entries: [] },
  { key: 'snacks', label: 'Snacks', icon: '🍎', entries: [] },
]

function getDateLabel(offset: number) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  if (offset === 0) return 'Today'
  if (offset === -1) return 'Yesterday'
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export default function MealLogPage() {
  const [dayOffset, setDayOffset] = useState(0)
  const [meals, setMeals] = useState<Meal[]>(INITIAL_MEALS)
  const [searchQuery, setSearchQuery] = useState('')
  const [addingTo, setAddingTo] = useState<string | null>(null)
  const [sortField, setSortField] = useState<'name' | 'cal' | 'protein' | 'carbs' | 'fat'>('cal')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const allEntries = useMemo(() => meals.flatMap(m => m.entries.map(e => ({ ...e, meal: m.label }))), [meals])
  const sortedEntries = useMemo(() => [...allEntries].sort((a, b) => {
    const av = sortField === 'name' ? a.name : a[sortField]
    const bv = sortField === 'name' ? b.name : b[sortField]
    return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
  }), [allEntries, sortField, sortDir])

  const totals = useMemo(() => allEntries.reduce((t, e) => ({
    cal: t.cal + e.cal, protein: t.protein + e.protein,
    carbs: t.carbs + e.carbs, fat: t.fat + e.fat
  }), { cal: 0, protein: 0, carbs: 0, fat: 0 }), [allEntries])

  const searchResults = FOOD_DB.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 6)

  const addEntry = (mealKey: string, food: typeof FOOD_DB[0]) => {
    setMeals(prev => prev.map(m => m.key === mealKey
      ? { ...m, entries: [...m.entries, { ...food, id: `${mealKey}-${Date.now()}` }] }
      : m))
    setAddingTo(null)
    setSearchQuery('')
  }

  const removeEntry = (mealKey: string, id: string) => {
    setMeals(prev => prev.map(m => m.key === mealKey ? { ...m, entries: m.entries.filter(e => e.id !== id) } : m))
  }

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('desc') }
  }

  return (
    <div className="p-6 lg:p-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Meal Log</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Track everything you eat and drink</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Barcode scanner (coming soon) */}
          <div className="tooltip-wrapper">
            <button className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all"
              style={{ border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
              <Camera size={17} />
            </button>
            <span className="tooltip-text">📷 Barcode Scanner — Coming Soon!</span>
          </div>
          <button onClick={() => window.print()} className="flex items-center gap-2 btn-secondary">
            <Printer size={15} /> Export PDF
          </button>
        </div>
      </div>

      {/* Date Navigator */}
      <div className="flex items-center gap-3">
        <button onClick={() => setDayOffset(d => d - 1)} className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all hover:border-[var(--accent-green)]"
          style={{ border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {[-3, -2, -1, 0].map(offset => (
            <button key={offset} onClick={() => setDayOffset(offset)}
              className="shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all"
              style={{
                background: dayOffset === offset ? 'var(--accent-green)' : 'var(--bg-card)',
                color: dayOffset === offset ? '#080B0F' : 'var(--text-secondary)',
                border: `1px solid ${dayOffset === offset ? 'var(--accent-green)' : 'var(--border)'}`,
                fontWeight: dayOffset === offset ? 700 : 500,
              }}>
              {getDateLabel(offset)}
            </button>
          ))}
        </div>
        <button onClick={() => setDayOffset(d => Math.min(d + 1, 0))} disabled={dayOffset === 0}
          className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all hover:border-[var(--accent-green)] disabled:opacity-30"
          style={{ border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Daily Totals */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Calories', value: Math.round(totals.cal), unit: 'kcal', color: 'var(--accent-green)' },
          { label: 'Protein', value: Math.round(totals.protein), unit: 'g', color: 'var(--accent-blue)' },
          { label: 'Carbs', value: Math.round(totals.carbs), unit: 'g', color: 'var(--accent-orange)' },
          { label: 'Fat', value: Math.round(totals.fat), unit: 'g', color: '#FACC15' },
        ].map(s => (
          <div key={s.label} className="glass-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            <p className="text-2xl font-bold font-display" style={{ color: s.color }}>{s.value}<span className="text-sm font-normal ml-1" style={{ color: 'var(--text-muted)' }}>{s.unit}</span></p>
          </div>
        ))}
      </div>

      {/* Meals */}
      <div className="space-y-4">
        {meals.map(meal => (
          <div key={meal.key} className="glass-card overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-3">
                <span className="text-xl">{meal.icon}</span>
                <div>
                  <p className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>{meal.label}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {Math.round(meal.entries.reduce((s, e) => s + e.cal, 0))} kcal
                  </p>
                </div>
              </div>
              <button onClick={() => setAddingTo(meal.key)}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all"
                style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)', border: '1px solid var(--border-glow)' }}>
                <Plus size={13} /> Add Food
              </button>
            </div>

            {/* Search input for this meal */}
            {addingTo === meal.key && (
              <div className="p-4 border-b" style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}>
                <div className="relative mb-3">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input className="np-input pl-9 pr-9" placeholder="Search foods..." value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)} autoFocus />
                  <button onClick={() => { setAddingTo(null); setSearchQuery('') }} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>
                    <X size={14} />
                  </button>
                </div>
                {searchQuery && (
                  <div className="space-y-1">
                    {searchResults.map(food => (
                      <button key={food.name} onClick={() => addEntry(meal.key, food)}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-left transition-colors hover:bg-[var(--bg-card-hover)]">
                        <div>
                          <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{food.name}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{food.amount} · P:{food.protein}g C:{food.carbs}g F:{food.fat}g</p>
                        </div>
                        <span className="font-bold ml-3" style={{ color: 'var(--accent-green)' }}>{food.cal} kcal</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {meal.entries.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Nothing logged yet · Click &quot;Add Food&quot; to start</p>
              </div>
            ) : (
              <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                {meal.entries.map(e => (
                  <div key={e.id} className="flex items-center justify-between px-4 py-3 hover:bg-[var(--bg-card-hover)] transition-colors">
                    <div>
                      <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{e.name}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{e.amount}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden md:flex gap-3 text-xs">
                        <span style={{ color: '#60A5FA' }}>P: {e.protein}g</span>
                        <span style={{ color: '#FB923C' }}>C: {e.carbs}g</span>
                        <span style={{ color: '#FACC15' }}>F: {e.fat}g</span>
                      </div>
                      <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{e.cal} kcal</span>
                      <button onClick={() => removeEntry(meal.key, e.id)} style={{ color: 'var(--text-muted)' }}
                        className="hover:text-red-400 transition-colors"><X size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sortable Nutrition Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>📋 All Foods Today</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
                {['name', 'cal', 'protein', 'carbs', 'fat'].map(f => (
                  <th key={f} onClick={() => toggleSort(f as typeof sortField)}
                    className="px-4 py-3 text-left cursor-pointer select-none transition-colors hover:text-[var(--accent-green)]"
                    style={{ color: sortField === f ? 'var(--accent-green)' : 'var(--text-muted)', fontWeight: 600 }}>
                    {f === 'cal' ? 'Calories' : f.charAt(0).toUpperCase() + f.slice(1)}
                    {sortField === f && (sortDir === 'asc' ? ' ↑' : ' ↓')}
                  </th>
                ))}
                <th className="px-4 py-3 text-left" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Meal</th>
              </tr>
            </thead>
            <tbody>
              {sortedEntries.map((e, i) => (
                <tr key={i} className="transition-colors hover:bg-[var(--bg-card-hover)]"
                  style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className="px-4 py-3 font-medium" style={{ color: 'var(--text-primary)' }}>{e.name}</td>
                  <td className="px-4 py-3 font-bold" style={{ color: 'var(--accent-green)' }}>{e.cal}</td>
                  <td className="px-4 py-3" style={{ color: '#60A5FA' }}>{e.protein}g</td>
                  <td className="px-4 py-3" style={{ color: '#FB923C' }}>{e.carbs}g</td>
                  <td className="px-4 py-3" style={{ color: '#FACC15' }}>{e.fat}g</td>
                  <td className="px-4 py-3 text-xs" style={{ color: 'var(--text-muted)' }}>{(e as typeof e & {meal:string}).meal}</td>
                </tr>
              ))}
              {sortedEntries.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>No foods logged yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
