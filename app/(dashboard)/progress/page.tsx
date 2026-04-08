'use client'
import dynamic from 'next/dynamic'
import { generateWeeklyData, generateHeatmapData } from '@/lib/nutrition'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, RadialLinearScale, Filler, Tooltip, Legend } from 'chart.js'
import { useMemo } from 'react'

const Line = dynamic(() => import('react-chartjs-2').then(m => m.Line), { ssr: false })
const Bar = dynamic(() => import('react-chartjs-2').then(m => m.Bar), { ssr: false })
const Radar = dynamic(() => import('react-chartjs-2').then(m => m.Radar), { ssr: false })

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, RadialLinearScale, Filler, Tooltip, Legend)

const C = { green: '#4ADE80', blue: '#60A5FA', orange: '#FB923C', yellow: '#FACC15', purple: '#A78BFA', red: '#F87171' }
const axisStyle = { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8B97A8', font: { size: 11 } }, border: { display: false } }
const tooltipStyle = { backgroundColor: '#131820', borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1, titleColor: '#F0F4F8', bodyColor: '#8B97A8', padding: 10 }

const GOAL_WEIGHT = 78

export default function ProgressPage() {
  const weekly = useMemo(() => generateWeeklyData(), [])
  const heatmap = useMemo(() => generateHeatmapData(), [])

  // Chart 1: Weekly Calorie Trend
  const calorieData = {
    labels: weekly.labels,
    datasets: [{
      label: 'Calories', data: weekly.calories,
      borderColor: C.green, backgroundColor: `${C.green}15`,
      borderWidth: 2.5, fill: true, tension: 0.4,
      pointBackgroundColor: C.green, pointRadius: 4, pointHoverRadius: 7,
    }]
  }

  // Chart 2: Stacked Macro Bar
  const macroData = {
    labels: weekly.labels,
    datasets: [
      { label: 'Protein (g)', data: weekly.protein, backgroundColor: `${C.blue}cc`, stack: 'macro' },
      { label: 'Carbs (g)', data: weekly.carbs, backgroundColor: `${C.orange}cc`, stack: 'macro' },
      { label: 'Fat (g)', data: weekly.fat, backgroundColor: `${C.yellow}cc`, stack: 'macro' },
    ]
  }

  // Chart 3: Radar
  const radarData = {
    labels: ['Protein', 'Fiber', 'Iron', 'Calcium', 'Vitamin C', 'Omega-3'],
    datasets: [
      { label: 'Current', data: [85, 60, 72, 55, 90, 40], borderColor: C.green, backgroundColor: `${C.green}20`, borderWidth: 2, pointBackgroundColor: C.green },
      { label: 'Goal', data: [100, 100, 100, 100, 100, 100], borderColor: C.purple, backgroundColor: `${C.purple}10`, borderWidth: 1.5, borderDash: [4, 4], pointBackgroundColor: C.purple },
    ]
  }

  // Chart 4: Weight Trend
  const weightData = {
    labels: weekly.labels,
    datasets: [
      { label: 'Weight (kg)', data: weekly.weight, borderColor: C.blue, backgroundColor: `${C.blue}15`, borderWidth: 2, fill: true, tension: 0.4, pointBackgroundColor: C.blue, pointRadius: 4 },
      { label: 'Goal', data: Array(7).fill(GOAL_WEIGHT), borderColor: C.orange, borderWidth: 1.5, borderDash: [6, 4] as number[], pointRadius: 0, backgroundColor: 'transparent' },
    ]
  }

  const lineOpts = (yLabel?: string) => ({
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { ...tooltipStyle } },
    scales: {
      x: axisStyle,
      y: { ...axisStyle, ...(yLabel ? { title: { display: true, text: yLabel, color: '#8B97A8', font: { size: 10 } } } : {}) }
    }
  })

  return (
    <div className="p-6 lg:p-8 space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Progress</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Track your nutrition trends over time</p>
      </div>

      {/* Top stats summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg Daily Calories', value: '1,985', sub: 'This week', color: C.green },
          { label: 'Avg Protein', value: '148g', sub: 'vs 150g goal', color: C.blue },
          { label: 'Weight Change', value: '-1.1 kg', sub: 'This week', color: C.orange },
          { label: 'Goal Hit Rate', value: '71%', sub: 'Days on target', color: C.purple },
        ].map(s => (
          <div key={s.label} className="glass-card p-4">
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</p>
            <p className="text-2xl font-bold font-display" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Chart grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* 1. Weekly Calorie Trend */}
        <div className="glass-card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>📈 Weekly Calorie Trend</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Daily caloric intake this week</p>
          </div>
          <div style={{ height: '220px' }}>
            <Line data={calorieData} options={lineOpts('kcal')} />
          </div>
        </div>

        {/* 2. Macro Split */}
        <div className="glass-card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>🥗 Daily Macro Split</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Protein / Carbs / Fat breakdown (g)</p>
          </div>
          <div style={{ height: '220px' }}>
            <Bar data={macroData} options={{
              responsive: true, maintainAspectRatio: false,
              plugins: {
                legend: { position: 'top', labels: { color: '#8B97A8', font: { size: 10 }, boxWidth: 10, padding: 12 } },
                tooltip: { ...tooltipStyle }
              },
              scales: { x: axisStyle, y: axisStyle }
            }} />
          </div>
        </div>

        {/* 3. Nutrient Radar */}
        <div className="glass-card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>🎯 Nutrient Coverage</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Current week vs recommended daily values</p>
          </div>
          <div style={{ height: '220px' }}>
            <Radar data={radarData} options={{
              responsive: true, maintainAspectRatio: false,
              plugins: {
                legend: { position: 'top', labels: { color: '#8B97A8', font: { size: 10 }, boxWidth: 10 } },
                tooltip: { ...tooltipStyle }
              },
              scales: {
                r: {
                  grid: { color: 'rgba(255,255,255,0.06)' },
                  angleLines: { color: 'rgba(255,255,255,0.06)' },
                  pointLabels: { color: '#8B97A8', font: { size: 10 } },
                  ticks: { display: false },
                  min: 0, max: 100,
                }
              }
            }} />
          </div>
        </div>

        {/* 4. Weight Trend */}
        <div className="glass-card p-5">
          <div className="mb-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>⚖️ Weight Trend</h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Daily weight vs goal ({GOAL_WEIGHT} kg)</p>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)' }}>
                -{(weekly.weight[0] - weekly.weight[6]).toFixed(1)} kg this week
              </span>
            </div>
          </div>
          <div style={{ height: '220px' }}>
            <Line data={weightData} options={{
              responsive: true, maintainAspectRatio: false,
              plugins: {
                legend: { position: 'top', labels: { color: '#8B97A8', font: { size: 10 }, boxWidth: 10 } },
                tooltip: { ...tooltipStyle }
              },
              scales: { x: axisStyle, y: { ...axisStyle, min: 79, max: 84 } }
            }} />
          </div>
        </div>
      </div>

      {/* 5. Streak Heatmap */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>🔥 Consistency Heatmap</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Last 90 days · Color = calorie goal hit %</p>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <span>Miss</span>
            {[0.1, 0.3, 0.6, 0.85, 1].map(v => (
              <div key={v} className="w-3 h-3 rounded-sm" style={{ background: `rgba(74,222,128,${v})` }} />
            ))}
            <span>Hit</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {heatmap.map((day, i) => (
            <div key={i}
              title={`${day.date}: ${Math.round(day.pct * 100)}%`}
              className="w-3 h-3 rounded-sm cursor-pointer transition-transform hover:scale-125"
              style={{ background: day.pct > 0 ? `rgba(74,222,128,${day.pct.toFixed(2)})` : 'var(--bg-secondary)' }} />
          ))}
        </div>
        <div className="flex gap-6 mt-5 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <div>
            <p className="text-2xl font-bold font-display" style={{ color: 'var(--accent-orange)' }}>🔥 23</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Current streak</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>31</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Longest streak</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-display" style={{ color: C.purple }}>71%</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Goal hit rate (90d)</p>
          </div>
        </div>
      </div>
    </div>
  )
}
