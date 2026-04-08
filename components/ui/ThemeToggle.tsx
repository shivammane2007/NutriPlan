'use client'
import { Sun, Moon } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('nutriplan-theme')
    if (saved === 'light') setIsDark(false)
  }, [])

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('nutriplan-theme', theme)
  }, [isDark])

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
      style={{ border: '1px solid var(--border)', background: 'var(--bg-card)' }}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle theme">
      {isDark
        ? <Sun size={16} style={{ color: 'var(--accent-orange)' }} />
        : <Moon size={16} style={{ color: 'var(--accent-blue)' }} />
      }
    </button>
  )
}
