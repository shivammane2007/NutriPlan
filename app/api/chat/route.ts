import { auth } from '@/lib/auth'
import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `You are NutriBot, an expert AI nutrition coach integrated into NutriPlan — a health and nutrition tracking app. You are warm, encouraging, science-backed, and practical.

Your capabilities:
- Analyze the user's current macro intake and suggest improvements
- Generate personalized meal plans based on goals (weight loss, muscle gain, maintenance)
- Explain nutritional science in simple language
- Suggest specific foods or recipes that fit their macros
- Alert users about nutritional deficiencies based on their logs
- Create grocery lists based on weekly meal plans
- Answer questions about food nutrition, calories, and dietary restrictions

Tone: Friendly, motivating, but data-driven. Use emojis sparingly but effectively. Keep responses concise (2–4 paragraphs max unless generating a meal plan). Always end with an actionable next step.

When generating meal plans, use this structured format:
**Day: [Day Name]**
- Breakfast: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g
- Lunch: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g
- Dinner: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g
- Snack: [Meal Name] — [cal] kcal | P: [g]g | C: [g]g | F: [g]g
**Daily Total: [cal] kcal | P: [g]g | C: [g]g | F: [g]g**`

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { messages, userContext } = await req.json()

    // If no API key, return a helpful mock response
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({
        message: `Hey ${userContext?.name?.split(' ')[0] || 'there'}! 👋 I'm NutriBot. I noticed my API key isn't configured yet — but once it is, I'll be able to analyze your macros, generate meal plans, and give you personalized coaching! For now, here's a tip: you're doing great by tracking your nutrition. Keep it up! 💪\n\n**Next step**: Add your ANTHROPIC_API_KEY to .env.local to unlock full AI features.`
      })
    }

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

    const contextBlock = userContext ? `[User Nutrition Context]
Name: ${userContext.name}
Goal: ${userContext.goal}
Today's intake: ${userContext.calories} kcal | Protein: ${userContext.protein}g | Carbs: ${userContext.carbs}g | Fat: ${userContext.fat}g
Daily target: ${userContext.targetCalories} kcal
Current streak: ${userContext.streak} days` : ''

    const fullMessages = [
      ...(contextBlock ? [
        { role: 'user' as const, content: contextBlock },
        { role: 'assistant' as const, content: `Got it! I've loaded your nutrition profile. I can see you're ${userContext?.calories} kcal into a ${userContext?.targetCalories} kcal target today. How can I help you optimize your nutrition?` }
      ] : []),
      ...messages
    ]

    const response = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: fullMessages,
    })

    const text = response.content[0].type === 'text' ? response.content[0].text : ''
    return NextResponse.json({ message: text })

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { message: 'I\'m having a moment! Please try again shortly. 🙏' },
      { status: 200 }
    )
  }
}
