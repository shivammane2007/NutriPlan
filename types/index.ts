// ═══════════════════════════════════════════
//   CORE APPLICATION TYPES
// ═══════════════════════════════════════════

export interface User {
  id: string
  name: string
  email: string
  hashedPassword?: string
  image?: string
  createdAt: Date
  goal?: 'lose' | 'gain' | 'maintain' | 'healthy'
  age?: number
  weight?: number
  height?: number
  gender?: 'male' | 'female'
}

export interface FoodEntry {
  id: string
  name: string
  amount: string
  cal: number
  protein: number
  carbs: number
  fat: number
  fiber: number
}

export interface Meal {
  key: 'breakfast' | 'lunch' | 'dinner' | 'snacks'
  label: string
  icon: string
  entries: FoodEntry[]
}

export interface NutritionGoal {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
}

export interface DayLog {
  date: string          // YYYY-MM-DD
  meals: Meal[]
  water: number         // glasses
  weight?: number       // kg
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp?: Date
}

export interface UserContext {
  name: string
  goal: string
  calories: number
  protein: number
  carbs: number
  fat: number
  targetCalories: number
  streak: number
}

export interface FoodItem {
  name: string
  cal: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  amount: string
}

export interface Suggestion {
  name: string
  cal: number
  time: string
  emoji: string
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  tags: string[]
  macros: { p: number; c: number; f: number }
  ingredients: string
}

export interface DeficiencyAlert {
  nutrient: string
  severity: 'high' | 'medium' | 'low'
  suggestion: string
  icon: string
}

export interface WeeklyData {
  labels: string[]
  calories: number[]
  protein: number[]
  carbs: number[]
  fat: number[]
  weight: number[]
}

export interface MealPlanDay {
  day: string
  meals: {
    type: string
    name: string
    calories: number
    protein: number
    carbs: number
    fat: number
    recipe: string
  }[]
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
}
