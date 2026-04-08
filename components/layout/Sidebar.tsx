'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, UtensilsCrossed, Sparkles, BookOpen, TrendingUp, Leaf, LogOut } from 'lucide-react'
import { signOut } from 'next-auth/react'
import ThemeToggle from '@/components/ui/ThemeToggle'
import clsx from 'clsx'

const NAV_ITEMS = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/meal-log', icon: UtensilsCrossed, label: 'Meal Log' },
  { href: '/ai-coach', icon: Sparkles, label: 'AI Coach' },
  { href: '/recipes', icon: BookOpen, label: 'Recipes' },
  { href: '/progress', icon: TrendingUp, label: 'Progress' },
]

interface SidebarProps {
  userName?: string | null
  userEmail?: string | null
}

export default function Sidebar({ userName, userEmail }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="dashboard-sidebar">
      {/* Logo */}
      <div className="p-5 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--accent-green-dim)', border: '1px solid var(--border-glow)' }}>
            <Leaf size={16} style={{ color: 'var(--accent-green)' }} />
          </div>
          <span className="text-lg font-bold font-display" style={{ color: 'var(--text-primary)' }}>
            Nutri<span style={{ color: 'var(--accent-green)' }}>Plan</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider mb-3 px-3"
          style={{ color: 'var(--text-muted)' }}>Menu</p>
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                active
                  ? 'text-[var(--accent-green)]'
                  : 'hover:text-[var(--text-primary)]'
              )}
              style={{
                background: active ? 'var(--accent-green-dim)' : 'transparent',
                color: active ? 'var(--accent-green)' : 'var(--text-secondary)',
              }}>
              <Icon size={17} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-4 border-t space-y-3" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between px-1">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Theme</span>
          <ThemeToggle />
        </div>
        {/* User profile */}
        <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg-card)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)' }}>
            {userName?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{userName || 'User'}</p>
            <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{userEmail}</p>
          </div>
          <button onClick={() => signOut({ callbackUrl: '/sign-in' })} title="Sign out"
            className="transition-colors" style={{ color: 'var(--text-muted)' }}>
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  )
}
