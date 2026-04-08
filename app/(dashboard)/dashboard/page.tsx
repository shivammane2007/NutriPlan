import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import DashboardClient from '@/components/dashboard/DashboardClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard — NutriPlan 2.0',
  description: 'Your daily nutrition overview, macro tracking, and AI insights.',
}

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect('/sign-in')

  return <DashboardClient userName={session.user?.name || 'there'} />
}
