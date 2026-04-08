import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'NutriPlan 2.0 — AI-Powered Nutrition Intelligence',
  description: 'Track smarter, eat better, live longer. NutriPlan uses AI to generate personalized meal plans, flag nutritional deficiencies, and coach you through natural language. The nutrition app that thinks.',
  keywords: 'nutrition tracker, AI meal planner, calorie tracker, macro tracking, diet app',
  authors: [{ name: 'NutriPlan' }],
  openGraph: {
    title: 'NutriPlan 2.0 — AI-Powered Nutrition Intelligence',
    description: 'Your AI-powered nutrition companion. Track smarter, eat better, live longer.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#080B0F" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const t = localStorage.getItem('nutriplan-theme') || 'dark';
                document.documentElement.setAttribute('data-theme', t);
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className={`${syne.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  )
}
