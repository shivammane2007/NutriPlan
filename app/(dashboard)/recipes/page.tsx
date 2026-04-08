'use client'
import { useState } from 'react'
import { Clock, Sparkles } from 'lucide-react'
import { SUGGESTIONS } from '@/lib/nutrition'

const FILTERS = ['all', 'breakfast', 'lunch', 'dinner', 'snack'] as const
type Filter = typeof FILTERS[number]

const TAG_STYLES: Record<string, [string, string]> = {
  protein: ['var(--accent-blue-dim)', 'var(--accent-blue)'],
  carb: ['var(--accent-orange-dim)', 'var(--accent-orange)'],
  fat: ['var(--accent-yellow-dim)', 'var(--accent-yellow)'],
  veg: ['var(--accent-green-dim)', 'var(--accent-green)'],
  low: ['var(--accent-red-dim)', 'var(--accent-red)'],
}

export default function RecipesPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [openBot, setOpenBot] = useState<string | null>(null)

  const filtered = SUGGESTIONS.filter(s => filter === 'all' || s.type === filter)

  const askNutriBot = (recipeName: string) => {
    const prompt = encodeURIComponent(`How can I make ${recipeName} higher in protein and lower in carbs?`)
    window.dispatchEvent(new CustomEvent('open-nutribot', { detail: prompt }))
    setOpenBot(recipeName)
  }

  return (
    <div className="p-6 lg:p-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Recipes</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Meal ideas curated for your goals</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className="px-4 py-2 rounded-full text-sm font-medium capitalize transition-all"
            style={{
              background: filter === f ? 'var(--accent-green)' : 'var(--bg-card)',
              color: filter === f ? '#080B0F' : 'var(--text-secondary)',
              border: `1px solid ${filter === f ? 'var(--accent-green)' : 'var(--border)'}`,
            }}>
            {f}
          </button>
        ))}
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(recipe => (
          <div key={recipe.name} className="glass-card overflow-hidden flex flex-col group">
            {/* Emoji hero */}
            <div className="h-28 flex items-center justify-center text-5xl transition-transform duration-300 group-hover:scale-110"
              style={{ background: 'var(--bg-secondary)' }}>
              {recipe.emoji}
            </div>

            <div className="p-4 flex flex-col flex-1 gap-3">
              <div>
                <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>{recipe.name}</h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-bold" style={{ color: 'var(--accent-green)' }}>{recipe.cal} kcal</span>
                  <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                    <Clock size={11} /> {recipe.time}
                  </div>
                </div>
              </div>

              {/* Macro pills */}
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-full" style={{ background: 'var(--accent-blue-dim)', color: 'var(--accent-blue)' }}>P:{recipe.macros.p}g</span>
                <span className="px-2 py-0.5 rounded-full" style={{ background: 'var(--accent-orange-dim)', color: 'var(--accent-orange)' }}>C:{recipe.macros.c}g</span>
                <span className="px-2 py-0.5 rounded-full" style={{ background: 'var(--accent-yellow-dim)', color: 'var(--accent-yellow)' }}>F:{recipe.macros.f}g</span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {recipe.tags.map(tag => {
                  const [bg, color] = TAG_STYLES[tag] || ['var(--bg-secondary)', 'var(--text-muted)']
                  return (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full capitalize"
                      style={{ background: bg, color }}>
                      {tag === 'low' ? 'low cal' : tag}
                    </span>
                  )
                })}
              </div>

              <p className="text-xs leading-relaxed flex-1" style={{ color: 'var(--text-muted)' }}>{recipe.ingredients}</p>

              <div className="flex gap-2 mt-auto">
                <button className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all hover:opacity-90 active:scale-95"
                  style={{ background: 'var(--accent-green)', color: '#080B0F' }}>
                  Add to Log
                </button>
                <button onClick={() => askNutriBot(recipe.name)}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)', border: '1px solid var(--border-glow)' }}>
                  <Sparkles size={12} /> NutriBot
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
