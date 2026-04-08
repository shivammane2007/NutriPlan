'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, UtensilsCrossed, Sparkles, BookOpen, TrendingUp } from 'lucide-react'
import clsx from 'clsx'

const NAV_ITEMS = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/meal-log', icon: UtensilsCrossed, label: 'Log' },
  { href: '/ai-coach', icon: Sparkles, label: 'AI' },
  { href: '/recipes', icon: BookOpen, label: 'Recipes' },
  { href: '/progress', icon: TrendingUp, label: 'Progress' },
]

export default function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="mobile-bottom-nav fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-2 py-2 border-t"
      style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)', paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}>
      {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
        const active = pathname === href
        return (
          <Link key={href} href={href}
            className={clsx(
              'flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all duration-150 min-w-[56px]',
              active ? 'text-[var(--accent-green)]' : 'text-[var(--text-muted)]'
            )}>
            <Icon size={active ? 22 : 20} strokeWidth={active ? 2.5 : 1.75} />
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
