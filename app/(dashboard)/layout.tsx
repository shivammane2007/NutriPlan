import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import MobileNav from '@/components/layout/MobileNav'
import ChatInterface from '@/components/chatbot/ChatInterface'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) redirect('/sign-in')

  const userContext = {
    name: session.user?.name || 'there',
    goal: 'maintain',
    calories: 1240,
    protein: 94,
    carbs: 148,
    fat: 42,
    targetCalories: 2000,
    streak: 23,
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        userName={session.user?.name}
        userEmail={session.user?.email}
      />
      <main className="dashboard-main">
        {children}
      </main>
      <MobileNav />
      <ChatInterface userContext={userContext} />
    </div>
  )
}
