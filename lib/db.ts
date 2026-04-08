import bcrypt from 'bcryptjs'
import { User } from '@/types'

// ═══════════════════════════════════════════
//   IN-MEMORY USER STORE (Demo / Hackathon)
//   Replace with Prisma + DB in production
// ═══════════════════════════════════════════

const users = new Map<string, User & { hashedPassword: string }>()

// Pre-seed a demo user for judges
async function seedDemoUser() {
  const hashedPassword = await bcrypt.hash('Demo123!', 10)
  const demoUser: User & { hashedPassword: string } = {
    id: 'demo-user-001',
    name: 'Alex Johnson',
    email: 'demo@nutriplan.app',
    hashedPassword,
    goal: 'maintain',
    age: 28,
    weight: 75,
    height: 178,
    gender: 'male',
    createdAt: new Date(),
  }
  users.set(demoUser.email, demoUser)
}

// Seed on module load
seedDemoUser()

export async function getUserByEmail(email: string) {
  return users.get(email.toLowerCase()) || null
}

export async function getUserById(id: string) {
  for (const user of users.values()) {
    if (user.id === id) return user
  }
  return null
}

export async function registerUser(data: {
  name: string
  email: string
  password: string
  goal?: string
  age?: number
  weight?: number
  height?: number
  gender?: string
}) {
  const existing = await getUserByEmail(data.email)
  if (existing) throw new Error('User already exists')

  const hashedPassword = await bcrypt.hash(data.password, 10)
  const user: User & { hashedPassword: string } = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name: data.name,
    email: data.email.toLowerCase(),
    hashedPassword,
    goal: (data.goal as User['goal']) || 'maintain',
    age: data.age,
    weight: data.weight,
    height: data.height,
    gender: (data.gender as User['gender']) || 'male',
    createdAt: new Date(),
  }
  users.set(user.email, user)
  return { id: user.id, name: user.name, email: user.email }
}

export async function validateCredentials(email: string, password: string) {
  const user = await getUserByEmail(email)
  if (!user) return null
  const match = await bcrypt.compare(password, user.hashedPassword)
  if (!match) return null
  return { id: user.id, name: user.name, email: user.email }
}
