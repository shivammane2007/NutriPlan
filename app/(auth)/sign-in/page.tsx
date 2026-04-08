import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import SignInForm from '@/components/auth/SignInForm'
import GoogleSignInButton from '@/components/auth/GoogleSignInButton'
import { Leaf } from 'lucide-react'

const STATS = [
  { label: 'Calories Today', value: '1,847 kcal', color: 'var(--accent-green)' },
  { label: 'Protein Goal', value: '94% hit ✓', color: 'var(--accent-blue)' },
  { label: 'Day Streak', value: '🔥 23 days', color: 'var(--accent-orange)' },
]

export default async function SignInPage() {
  const session = await auth()
  if (session) redirect('/dashboard')

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2" style={{ background: 'var(--bg-primary)' }}>
      {/* Left Panel — Visual */}
      <div className="hidden lg:flex items-center justify-center relative overflow-hidden p-12"
        style={{ background: 'var(--gradient-hero)' }}>
        {/* Ambient glow orbs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-5 blur-[100px]"
          style={{ background: 'var(--accent-green)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full opacity-5 blur-[80px]"
          style={{ background: 'var(--accent-blue)' }} />

        <div className="relative z-10 text-center space-y-8 max-w-sm">
          {/* Logo */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-green-dim)', border: '1px solid var(--border-glow)' }}>
                <Leaf size={20} style={{ color: 'var(--accent-green)' }} />
              </div>
              <span className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
                Nutri<span style={{ color: 'var(--accent-green)' }}>Plan</span>
              </span>
            </div>
            <h2 className="text-3xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
              Your AI Nutrition<br />Coach Awaits
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Track smarter, eat better, live longer. The only nutrition app where your data talks back to you.
            </p>
          </div>

          {/* Floating stat cards */}
          <div className="space-y-3">
            {STATS.map((stat, i) => (
              <div key={stat.label}
                className={i % 2 === 0 ? 'animate-float' : 'animate-float-delay'}
                style={{ animationDelay: `${i * 0.3}s` }}>
                <div className="flex items-center justify-between px-5 py-3 rounded-2xl"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{stat.label}</span>
                  <span className="text-sm font-semibold font-display" style={{ color: stat.color }}>{stat.value}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs"
              style={{ background: 'var(--accent-green-dim)', border: '1px solid var(--border-glow)', color: 'var(--accent-green)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)] animate-ping-soft" />
              AI-powered nutritional insights
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex items-center justify-center p-8" style={{ background: 'var(--bg-primary)' }}>
        <div className="w-full max-w-sm space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden text-center">
            <span className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
              Nutri<span style={{ color: 'var(--accent-green)' }}>Plan</span>
            </span>
          </div>

          <div>
            <h1 className="text-2xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Welcome back</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Sign in to continue your nutrition journey</p>
          </div>

          {/* Google OAuth */}
          <GoogleSignInButton />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: 'var(--border)' }} />
            </div>
            <div className="relative flex justify-center text-xs px-2" style={{ background: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
              <span style={{ background: 'var(--bg-primary)' }} className="px-2">or continue with email</span>
            </div>
          </div>

          <SignInForm />

          <p className="text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
            New here?{' '}
            <a href="/sign-up" className="font-medium hover:underline" style={{ color: 'var(--accent-green)' }}>
              Create a free account
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
