import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import SignUpForm from '@/components/auth/SignUpForm'
import { Leaf } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Create Account — NutriPlan 2.0',
  description: 'Join NutriPlan and get personalized AI nutrition coaching in minutes.',
}

export default async function SignUpPage() {
  const session = await auth()
  if (session) redirect('/dashboard')

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--gradient-hero)' }}>
      {/* Ambient glow */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5 blur-[120px] pointer-events-none"
        style={{ background: 'var(--accent-green)' }} />

      <div className="w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--accent-green-dim)', border: '1px solid var(--border-glow)' }}>
              <Leaf size={18} style={{ color: 'var(--accent-green)' }} />
            </div>
            <span className="text-xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
              Nutri<span style={{ color: 'var(--accent-green)' }}>Plan</span>
            </span>
          </div>
          <h1 className="text-3xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>Get Started Free</h1>
          <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
            Set up your personalized nutrition profile in 2 minutes
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <SignUpForm />
        </div>

        <p className="text-center text-sm mt-6" style={{ color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <a href="/sign-in" className="font-medium hover:underline" style={{ color: 'var(--accent-green)' }}>
            Sign in
          </a>
        </p>
      </div>
    </div>
  )
}
