'use client'
import { useState, useMemo, useCallback, useEffect } from 'react'
import { Droplets, Sparkles, X, AlertTriangle, Info, Plus, Search } from 'lucide-react'
import dynamic from 'next/dynamic'
import CalorieCard from '@/components/dashboard/CalorieCard'
import MealSection from '@/components/dashboard/MealSection'
import StreakBadge from '@/components/dashboard/StreakBadge'
import { FoodEntry, Meal } from '@/types'
import { FOOD_DB, getDeficiencyAlerts } from '@/lib/nutrition'

const MacroRing = dynamic(() => import('@/components/dashboard/MacroRing'), { ssr: false })
const NutritionChart = dynamic(() => import('@/components/dashboard/NutritionChart'), { ssr: false })

const WEEKLY_CALS = [1850, 2100, 1920, 2050, 1780, 2200, 1650]
const WEEKLY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const INITIAL_MEALS: Meal[] = [
  {
    key: 'breakfast', label: 'Breakfast', icon: '🌅',
    entries: [
      { id: 'b1', name: 'Greek Yogurt', amount: '170g', cal: 100, protein: 17, carbs: 6, fat: 0.7, fiber: 0 },
      { id: 'b2', name: 'Banana', amount: '1 medium', cal: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6 },
      { id: 'b3', name: 'Oatmeal', amount: '1 cup cooked', cal: 154, protein: 5.4, carbs: 28, fat: 2.6, fiber: 4 },
    ]
  },
  {
    key: 'lunch', label: 'Lunch', icon: '☀️',
    entries: [
      { id: 'l1', name: 'Grilled Chicken', amount: '150g', cal: 248, protein: 46, carbs: 0, fat: 5.4, fiber: 0 },
      { id: 'l2', name: 'Brown Rice', amount: '1 cup', cal: 216, protein: 5, carbs: 45, fat: 1.8, fiber: 3.5 },
      { id: 'l3', name: 'Broccoli', amount: '1 cup', cal: 55, protein: 3.7, carbs: 11, fat: 0.6, fiber: 5.1 },
    ]
  },
  { key: 'dinner', label: 'Dinner', icon: '🌙', entries: [] },
  {
    key: 'snacks', label: 'Snacks', icon: '🍎',
    entries: [
      { id: 's1', name: 'Almonds', amount: '28g', cal: 164, protein: 6, carbs: 6, fat: 14, fiber: 3.5 },
      { id: 's2', name: 'Apple', amount: '1 medium', cal: 95, protein: 0.5, carbs: 25, fat: 0.3, fiber: 4.4 },
    ]
  },
]

interface AddFoodModalProps {
  mealLabel: string
  onClose: () => void
  onAdd: (entry: Omit<FoodEntry, 'id'>) => void
}

function AddFoodModal({ mealLabel, onClose, onAdd }: AddFoodModalProps) {
  const [query, setQuery] = useState('')
  const [custom, setCustom] = useState({ name: '', amount: '', cal: '', protein: '', carbs: '', fat: '' })

  const results = FOOD_DB.filter(f => f.name.toLowerCase().includes(query.toLowerCase())).slice(0, 8)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
      <div className="w-full max-w-md rounded-2xl overflow-hidden animate-scale-in" onClick={e => e.stopPropagation()}
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        <div className="p-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold font-display" style={{ color: 'var(--text-primary)' }}>
              Add to {mealLabel}
            </h3>
            <button onClick={onClose} style={{ color: 'var(--text-muted)' }} className="hover:text-[var(--text-primary)] transition-colors">
              <X size={18} />
            </button>
          </div>
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input className="np-input pl-9" placeholder="Search foods..." value={query} onChange={e => setQuery(e.target.value)} autoFocus />
          </div>
        </div>

        {query && (
          <div className="max-h-60 overflow-y-auto divide-y" style={{ borderColor: 'var(--border)' }}>
            {results.length === 0 ? (
              <p className="p-4 text-sm text-center" style={{ color: 'var(--text-muted)' }}>No results found</p>
            ) : results.map(food => (
              <button key={food.name} onClick={() => { onAdd({ name: food.name, amount: food.amount, cal: food.cal, protein: food.protein, carbs: food.carbs, fat: food.fat, fiber: food.fiber }); onClose() }}
                className="w-full flex items-center justify-between px-5 py-3 text-left transition-colors hover:bg-[var(--bg-card-hover)]">
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{food.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{food.amount} · P:{food.protein}g C:{food.carbs}g F:{food.fat}g</p>
                </div>
                <span className="text-sm font-bold ml-4 flex-shrink-0" style={{ color: 'var(--accent-green)' }}>{food.cal} kcal</span>
              </button>
            ))}
          </div>
        )}

        {!query && (
          <div className="p-5 space-y-3">
            <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Or enter custom food:</p>
            <input className="np-input" placeholder="Food name" value={custom.name} onChange={e => setCustom(p => ({ ...p, name: e.target.value }))} />
            <div className="grid grid-cols-2 gap-3">
              <input className="np-input" placeholder="Amount (e.g. 100g)" value={custom.amount} onChange={e => setCustom(p => ({ ...p, amount: e.target.value }))} />
              <input className="np-input" type="number" placeholder="Calories" value={custom.cal} onChange={e => setCustom(p => ({ ...p, cal: e.target.value }))} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <input className="np-input" type="number" placeholder="Protein (g)" value={custom.protein} onChange={e => setCustom(p => ({ ...p, protein: e.target.value }))} />
              <input className="np-input" type="number" placeholder="Carbs (g)" value={custom.carbs} onChange={e => setCustom(p => ({ ...p, carbs: e.target.value }))} />
              <input className="np-input" type="number" placeholder="Fat (g)" value={custom.fat} onChange={e => setCustom(p => ({ ...p, fat: e.target.value }))} />
            </div>
            <button
              onClick={() => {
                if (!custom.name || !custom.cal) return
                onAdd({ name: custom.name, amount: custom.amount || '1 serving', cal: Number(custom.cal), protein: Number(custom.protein) || 0, carbs: Number(custom.carbs) || 0, fat: Number(custom.fat) || 0, fiber: 0 })
                onClose()
              }}
              className="btn-primary w-full flex items-center justify-center gap-2">
              <Plus size={15} /> Add Custom Food
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function DashboardClient({ userName }: { userName: string }) {
  const [meals, setMeals] = useState<Meal[]>(INITIAL_MEALS)
  const [water, setWater] = useState(3)
  const [addModal, setAddModal] = useState<{ mealKey: string; label: string } | null>(null)
  const [aiTip, setAiTip] = useState('')
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([])

  const goals = { calories: 2000, protein: 150, carbs: 220, fat: 65, fiber: 30 }

  const totals = useMemo(() => {
    let cal = 0, protein = 0, carbs = 0, fat = 0, fiber = 0
    meals.forEach(m => m.entries.forEach(e => { cal += e.cal; protein += e.protein; carbs += e.carbs; fat += e.fat; fiber += (e.fiber || 0) }))
    return { cal: Math.round(cal), protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat), fiber: Math.round(fiber) }
  }, [meals])

  const alerts = useMemo(() => getDeficiencyAlerts(totals.protein, totals.fiber, totals.cal, goals.calories, goals.protein)
    .filter(a => !dismissedAlerts.includes(a.nutrient)), [totals, dismissedAlerts, goals])

  const greeting = useMemo(() => {
    const h = new Date().getHours()
    if (h < 12) return `Good morning ☀️`
    if (h < 17) return `Good afternoon 🌿`
    return `Good evening 🌙`
  }, [])

  const handleRemove = useCallback((mealKey: string, id: string) => {
    setMeals(prev => prev.map(m => m.key === mealKey ? { ...m, entries: m.entries.filter(e => e.id !== id) } : m))
  }, [])

  const handleAdd = useCallback((mealKey: string, entry: Omit<FoodEntry, 'id'>) => {
    setMeals(prev => prev.map(m => m.key === mealKey ? { ...m, entries: [...m.entries, { ...entry, id: `${mealKey}-${Date.now()}` }] } : m))
  }, [])

  useEffect(() => {
    const tips = [
      "💡 You're 42g of protein away from your daily goal — try adding a Greek yogurt or shake after your next meal!",
      "🥦 Your fiber intake is looking low today. Add some leafy greens or chia seeds to hit your 30g target.",
      "⚡ Great job hitting 62% of your calorie goal by midday! Stay consistent and you'll nail it.",
      "💧 Hydration tip: Drinking water before meals can reduce caloric intake by up to 13%.",
    ]
    setAiTip(tips[Math.floor(Math.random() * tips.length)])
  }, [])

  return (
    <div className="p-6 lg:p-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
          {greeting}, {userName.split(' ')[0]}!
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Deficiency Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.map(alert => (
            <div key={alert.nutrient} className="flex items-start gap-3 p-4 rounded-xl"
              style={{
                background: alert.severity === 'high' ? 'var(--accent-red-dim)' : alert.severity === 'medium' ? 'var(--accent-orange-dim)' : 'var(--accent-blue-dim)',
                border: `1px solid ${alert.severity === 'high' ? 'var(--accent-red)' : alert.severity === 'medium' ? 'var(--accent-orange)' : 'var(--accent-blue)'}30`,
              }}>
              <span className="text-lg flex-shrink-0">{alert.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold" style={{ color: alert.severity === 'high' ? 'var(--accent-red)' : alert.severity === 'medium' ? 'var(--accent-orange)' : 'var(--accent-blue)' }}>
                  {alert.nutrient} Alert
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{alert.suggestion}</p>
              </div>
              <button onClick={() => setDismissedAlerts(p => [...p, alert.nutrient])} style={{ color: 'var(--text-muted)' }} className="flex-shrink-0">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <CalorieCard label="Calories" value={totals.cal} target={goals.calories} unit=" kcal" color="var(--accent-green)" icon="🔥" />
        <CalorieCard label="Protein" value={totals.protein} target={goals.protein} unit="g" color="var(--accent-blue)" icon="💪" />
        <CalorieCard label="Carbs" value={totals.carbs} target={goals.carbs} unit="g" color="var(--accent-orange)" icon="🌾" />
        <CalorieCard label="Fat" value={totals.fat} target={goals.fat} unit="g" color="#FACC15" icon="🥑" />
      </div>

      {/* Macro Ring + Streak + Water row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Macro Ring */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold font-display mb-5" style={{ color: 'var(--text-primary)' }}>📊 Macro Breakdown</h3>
          <MacroRing protein={totals.protein} carbs={totals.carbs} fat={totals.fat} calories={totals.cal} targetCalories={goals.calories} />
        </div>

        {/* Streak */}
        <StreakBadge current={23} longest={31} />

        {/* Water tracker */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Droplets size={17} style={{ color: 'var(--accent-blue)' }} />
              <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>Water Intake</h3>
            </div>
            <span className="text-sm font-bold" style={{ color: 'var(--accent-blue)' }}>{water}/8 glasses</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <button key={i}
                onClick={() => setWater(i < water ? i : i + 1)}
                className="aspect-square rounded-xl flex items-center justify-center text-lg transition-all duration-200 hover:scale-105"
                style={{
                  background: i < water ? 'var(--accent-blue-dim)' : 'var(--bg-secondary)',
                  border: `1px solid ${i < water ? 'rgba(96,165,250,0.4)' : 'var(--border)'}`,
                }}>
                💧
              </button>
            ))}
          </div>
          <div className="mt-3 progress-track">
            <div className="progress-fill" style={{ width: `${(water / 8) * 100}%`, background: 'var(--accent-blue)' }} />
          </div>
          <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>Goal: 8 glasses / 2L daily</p>
        </div>
      </div>

      {/* AI Tip of the Day */}
      {aiTip && (
        <div className="flex items-start gap-4 p-5 rounded-2xl animate-glow"
          style={{ background: 'var(--accent-green-dim)', border: '1px solid var(--border-glow)' }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(74,222,128,0.15)', border: '1px solid rgba(74,222,128,0.3)' }}>
            <Sparkles size={16} style={{ color: 'var(--accent-green)' }} />
          </div>
          <div>
            <p className="text-xs font-semibold mb-1" style={{ color: 'var(--accent-green)' }}>NutriBot Insight</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>{aiTip}</p>
          </div>
        </div>
      )}

      {/* Meals */}
      <div>
        <h2 className="text-lg font-bold font-display mb-4" style={{ color: 'var(--text-primary)' }}>Today's Meals</h2>
        <div className="space-y-4">
          {meals.map(meal => (
            <MealSection
              key={meal.key}
              mealKey={meal.key}
              label={meal.label}
              icon={meal.icon}
              entries={meal.entries}
              onRemove={(id) => handleRemove(meal.key, id)}
              onAdd={() => setAddModal({ mealKey: meal.key, label: meal.label })}
              defaultOpen={meal.key === 'breakfast' || meal.key === 'lunch'}
            />
          ))}
        </div>
      </div>

      {/* Weekly Trend Chart */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>📈 Weekly Calorie Trend</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Last 7 days</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            <div className="w-3 h-1 rounded" style={{ background: 'var(--accent-green)' }} />
            Calories
          </div>
        </div>
        <NutritionChart data={WEEKLY_CALS} labels={WEEKLY_LABELS} target={goals.calories} />
      </div>

      {/* Add Food Modal */}
      {addModal && (
        <AddFoodModal
          mealLabel={addModal.label}
          onClose={() => setAddModal(null)}
          onAdd={(entry) => handleAdd(addModal.mealKey, entry)}
        />
      )}
    </div>
  )
}
