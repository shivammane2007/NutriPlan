'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { Eye, EyeOff, ChevronRight, ChevronLeft, Loader2, Check } from 'lucide-react'
import clsx from 'clsx'

const GOALS = [
  { key: 'lose', label: 'Lose Weight', emoji: '🔥', desc: 'Burn fat, reduce calories' },
  { key: 'gain', label: 'Build Muscle', emoji: '💪', desc: 'Gain strength, increase protein' },
  { key: 'maintain', label: 'Maintain', emoji: '⚖️', desc: 'Stay at current weight' },
  { key: 'healthy', label: 'Eat Healthier', emoji: '🥗', desc: 'Better food quality & habits' },
]

interface FormData {
  name: string
  email: string
  password: string
  age: string
  weight: string
  height: string
  gender: string
  goal: string
}

export default function SignUpForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [form, setForm] = useState<FormData>({
    name: '', email: '', password: '',
    age: '', weight: '', height: '', gender: 'male',
    goal: '',
  })

  const update = (key: keyof FormData, value: string) =>
    setForm(prev => ({ ...prev, [key]: value }))

  const validateStep = () => {
    if (step === 1) {
      if (!form.name.trim()) return 'Name is required'
      if (!form.email.includes('@')) return 'Valid email is required'
      if (form.password.length < 8) return 'Password must be at least 8 characters'
    }
    if (step === 2) {
      if (!form.age || Number(form.age) < 10 || Number(form.age) > 100) return 'Enter a valid age'
      if (!form.weight || Number(form.weight) < 30) return 'Enter a valid weight (kg)'
      if (!form.height || Number(form.height) < 100) return 'Enter a valid height (cm)'
    }
    if (step === 3 && !form.goal) return 'Please select your goal'
    return null
  }

  const nextStep = () => {
    const err = validateStep()
    if (err) { setError(err); return }
    setError('')
    setStep(s => s + 1)
  }

  const handleSubmit = async () => {
    const err = validateStep()
    if (err) { setError(err); return }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          goal: form.goal,
          age: Number(form.age),
          weight: Number(form.weight),
          height: Number(form.height),
          gender: form.gender,
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Registration failed')
      }
      await signIn('credentials', { email: form.email, password: form.password, redirect: false })
      router.push('/dashboard')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs" style={{ color: 'var(--text-muted)' }}>
          <span>Step {step} of 3</span>
          <span>{step === 1 ? 'Account' : step === 2 ? 'Body Stats' : 'Your Goal'}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(step / 3) * 100}%`, background: 'var(--accent-green)' }} />
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl text-sm" style={{ background: 'var(--accent-red-dim)', border: '1px solid var(--accent-red)', color: 'var(--accent-red)' }}>
          {error}
        </div>
      )}

      {/* Step 1 — Account */}
      {step === 1 && (
        <div className="space-y-4 animate-slide-up">
          <div className="space-y-2">
            <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Full Name</label>
            <input className="np-input" placeholder="Alex Johnson" value={form.name} onChange={e => update('name', e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Email</label>
            <input className="np-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Password</label>
            <div className="relative">
              <input className="np-input pr-11" type={showPass ? 'text' : 'password'} placeholder="Min. 8 characters" value={form.password} onChange={e => update('password', e.target.value)} />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2 — Body Stats */}
      {step === 2 && (
        <div className="space-y-4 animate-slide-up">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Age</label>
              <input className="np-input" type="number" placeholder="28" value={form.age} onChange={e => update('age', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Gender</label>
              <select className="np-input" value={form.gender} onChange={e => update('gender', e.target.value)}
                style={{ background: 'var(--bg-secondary)' }}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Weight (kg)</label>
              <input className="np-input" type="number" placeholder="75" value={form.weight} onChange={e => update('weight', e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Height (cm)</label>
              <input className="np-input" type="number" placeholder="178" value={form.height} onChange={e => update('height', e.target.value)} />
            </div>
          </div>
        </div>
      )}

      {/* Step 3 — Goal */}
      {step === 3 && (
        <div className="grid grid-cols-2 gap-3 animate-slide-up">
          {GOALS.map(goal => (
            <button key={goal.key} type="button" onClick={() => update('goal', goal.key)}
              className={clsx(
                'p-4 rounded-2xl border text-left transition-all duration-200',
                form.goal === goal.key
                  ? 'border-[var(--accent-green)] bg-[var(--accent-green-dim)]'
                  : 'border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-glow)]'
              )}>
              <div className="text-2xl mb-2">{goal.emoji}</div>
              <div className="text-sm font-semibold font-display" style={{ color: 'var(--text-primary)' }}>{goal.label}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{goal.desc}</div>
              {form.goal === goal.key && (
                <div className="mt-2 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'var(--accent-green)' }}>
                  <Check size={12} className="text-black" />
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Navigation buttons */}
      <div className="flex gap-3">
        {step > 1 && (
          <button onClick={() => { setStep(s => s - 1); setError('') }} className="btn-secondary flex items-center gap-1.5">
            <ChevronLeft size={16} /> Back
          </button>
        )}
        {step < 3 ? (
          <button onClick={nextStep} className="btn-primary flex-1 flex items-center justify-center gap-1.5">
            Continue <ChevronRight size={16} />
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            {loading ? 'Creating account...' : '🚀 Create Account'}
          </button>
        )}
      </div>
    </div>
  )
}
