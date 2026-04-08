interface StreakBadgeProps {
  current: number
  longest: number
}

export default function StreakBadge({ current, longest }: StreakBadgeProps) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>Streak</h3>
        <span className="text-xs px-2 py-1 rounded-full font-medium"
          style={{ background: 'var(--accent-orange-dim)', color: 'var(--accent-orange)' }}>
          Active
        </span>
      </div>
      <div className="flex items-end gap-6">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-2xl">🔥</span>
            <span className="text-3xl font-bold font-display" style={{ color: 'var(--accent-orange)' }}>{current}</span>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Current streak</p>
        </div>
        <div className="w-px h-10 self-center" style={{ background: 'var(--border)' }} />
        <div>
          <div className="flex items-center gap-1 mb-1">
            <span className="text-lg">🏆</span>
            <span className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>{longest}</span>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Personal best</p>
        </div>
      </div>
      <div className="mt-4 flex gap-1">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex-1 h-1.5 rounded-full transition-all"
            style={{ background: i < current % 7 || current >= 7 ? 'var(--accent-orange)' : 'var(--border)' }} />
        ))}
      </div>
      <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>This week's consistency</p>
    </div>
  )
}
