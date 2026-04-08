// ═══════════════════════════════════════════
//   FOOD DATABASE
// ═══════════════════════════════════════════
export const FOOD_DB = [
  { name: 'Chicken Breast', cal: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, amount: '100g' },
  { name: 'Brown Rice (cooked)', cal: 216, protein: 5, carbs: 45, fat: 1.8, fiber: 3.5, amount: '1 cup' },
  { name: 'Avocado', cal: 234, protein: 3, carbs: 12, fat: 21, fiber: 9.8, amount: '1 whole' },
  { name: 'Greek Yogurt', cal: 100, protein: 17, carbs: 6, fat: 0.7, fiber: 0, amount: '170g' },
  { name: 'Banana', cal: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, amount: '1 medium' },
  { name: 'Oatmeal', cal: 154, protein: 5.4, carbs: 28, fat: 2.6, fiber: 4, amount: '1 cup cooked' },
  { name: 'Almonds', cal: 164, protein: 6, carbs: 6, fat: 14, fiber: 3.5, amount: '28g' },
  { name: 'Salmon', cal: 208, protein: 28, carbs: 0, fat: 10, fiber: 0, amount: '100g' },
  { name: 'Broccoli', cal: 55, protein: 3.7, carbs: 11, fat: 0.6, fiber: 5.1, amount: '1 cup' },
  { name: 'Egg', cal: 78, protein: 6, carbs: 0.6, fat: 5, fiber: 0, amount: '1 large' },
  { name: 'Sweet Potato', cal: 103, protein: 2.3, carbs: 24, fat: 0.1, fiber: 3.8, amount: '1 medium' },
  { name: 'Whole Milk', cal: 149, protein: 8, carbs: 12, fat: 8, fiber: 0, amount: '1 cup' },
  { name: 'Quinoa', cal: 222, protein: 8, carbs: 39, fat: 3.5, fiber: 5, amount: '1 cup cooked' },
  { name: 'Peanut Butter', cal: 190, protein: 7, carbs: 7, fat: 16, fiber: 1.9, amount: '2 tbsp' },
  { name: 'Apple', cal: 95, protein: 0.5, carbs: 25, fat: 0.3, fiber: 4.4, amount: '1 medium' },
  { name: 'Tuna (canned)', cal: 109, protein: 25, carbs: 0, fat: 0.5, fiber: 0, amount: '100g' },
  { name: 'Cottage Cheese', cal: 206, protein: 28, carbs: 8, fat: 9, fiber: 0, amount: '1 cup' },
  { name: 'Lentils', cal: 230, protein: 18, carbs: 40, fat: 0.8, fiber: 15.6, amount: '1 cup cooked' },
  { name: 'Blueberries', cal: 84, protein: 1.1, carbs: 21, fat: 0.5, fiber: 3.6, amount: '1 cup' },
  { name: 'Olive Oil', cal: 119, protein: 0, carbs: 0, fat: 13.5, fiber: 0, amount: '1 tbsp' },
  { name: 'Whey Protein Shake', cal: 120, protein: 24, carbs: 3, fat: 2, fiber: 0, amount: '1 scoop' },
  { name: 'Spinach', cal: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2, amount: '100g' },
  { name: 'Whole Wheat Bread', cal: 69, protein: 3.6, carbs: 12, fat: 1, fiber: 1.9, amount: '1 slice' },
  { name: 'Orange', cal: 62, protein: 1.2, carbs: 15, fat: 0.2, fiber: 3.1, amount: '1 medium' },
  { name: 'Cheddar Cheese', cal: 113, protein: 7, carbs: 0.4, fat: 9.3, fiber: 0, amount: '28g' },
]

export const SUGGESTIONS = [
  { name: 'Overnight Oats', cal: 380, time: '8 min prep', emoji: '🥣', type: 'breakfast', tags: ['carb','protein'], macros: {p:18,c:54,f:8}, ingredients: 'Oats, Greek yogurt, banana, honey' },
  { name: 'Avocado Toast & Eggs', cal: 420, time: '10 min', emoji: '🍳', type: 'breakfast', tags: ['fat','protein'], macros: {p:22,c:32,f:20}, ingredients: '2 eggs, avocado, whole grain bread' },
  { name: 'Berry Protein Smoothie', cal: 290, time: '5 min', emoji: '🥤', type: 'breakfast', tags: ['protein','low'], macros: {p:28,c:30,f:4}, ingredients: 'Protein powder, blueberries, banana, milk' },
  { name: 'Grilled Chicken Salad', cal: 460, time: '20 min', emoji: '🥗', type: 'lunch', tags: ['protein','veg'], macros: {p:42,c:18,f:22}, ingredients: 'Chicken breast, mixed greens, cherry tomatoes' },
  { name: 'Quinoa Buddha Bowl', cal: 530, time: '25 min', emoji: '🫙', type: 'lunch', tags: ['carb','veg','protein'], macros: {p:22,c:68,f:16}, ingredients: 'Quinoa, roasted veggies, tahini, chickpeas' },
  { name: 'Turkey Wrap', cal: 410, time: '10 min', emoji: '🌯', type: 'lunch', tags: ['protein','carb'], macros: {p:34,c:40,f:10}, ingredients: 'Turkey breast, whole wheat wrap, hummus, lettuce' },
  { name: 'Baked Salmon & Rice', cal: 570, time: '30 min', emoji: '🐟', type: 'dinner', tags: ['protein','fat'], macros: {p:48,c:45,f:16}, ingredients: 'Salmon fillet, brown rice, asparagus, lemon' },
  { name: 'Stir-Fry Tofu & Veggies', cal: 380, time: '20 min', emoji: '🥘', type: 'dinner', tags: ['veg','protein'], macros: {p:24,c:38,f:12}, ingredients: 'Tofu, broccoli, bell pepper, soy sauce, ginger' },
  { name: 'Beef & Sweet Potato', cal: 620, time: '35 min', emoji: '🍖', type: 'dinner', tags: ['protein','carb'], macros: {p:46,c:52,f:18}, ingredients: 'Lean beef, sweet potato, green beans, garlic' },
  { name: 'Almonds & Apple', cal: 260, time: 'Ready to eat', emoji: '🍎', type: 'snack', tags: ['fat','carb'], macros: {p:6,c:30,f:14}, ingredients: 'Almonds 28g, 1 apple' },
  { name: 'Greek Yogurt & Berries', cal: 180, time: 'Ready to eat', emoji: '🫐', type: 'snack', tags: ['protein','low'], macros: {p:17,c:22,f:2}, ingredients: 'Greek yogurt, blueberries, honey' },
  { name: 'Protein Energy Balls', cal: 210, time: '15 min prep', emoji: '⚡', type: 'snack', tags: ['protein','fat'], macros: {p:12,c:20,f:8}, ingredients: 'Oats, peanut butter, protein powder, honey' },
]

// ═══════════════════════════════════════════
//   MACRO GOAL DEFAULTS (by goal type)
// ═══════════════════════════════════════════
export const GOAL_PRESETS = {
  lose: { calories: 1700, protein: 140, carbs: 150, fat: 55 },
  gain: { calories: 2600, protein: 170, carbs: 280, fat: 75 },
  maintain: { calories: 2000, protein: 150, carbs: 220, fat: 65 },
  healthy: { calories: 1900, protein: 120, carbs: 210, fat: 60 },
}

// ═══════════════════════════════════════════
//   WEEKLY DATA MOCK (for charts)
// ═══════════════════════════════════════════
export function generateWeeklyData() {
  return {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    calories: [1850, 2100, 1920, 2050, 1780, 2200, 1650],
    protein:  [142,  158,  139,  162,  128,  175,  130],
    carbs:    [200,  235,  210,  225,  195,  248,  180],
    fat:      [60,   72,   65,   68,   58,   78,   55],
    weight:   [82.4, 82.2, 82.0, 81.8, 81.7, 81.5, 81.3],
  }
}

// ═══════════════════════════════════════════
//   CALORIE CALCULATION (Mifflin-St Jeor BMR × Activity)
// ═══════════════════════════════════════════
export function calculateBMR(weight: number, height: number, age: number, gender: 'male' | 'female') {
  if (gender === 'male') return 10 * weight + 6.25 * height - 5 * age + 5
  return 10 * weight + 6.25 * height - 5 * age - 161
}

const ACTIVITY_MULTIPLIERS = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 }
type ActivityLevel = keyof typeof ACTIVITY_MULTIPLIERS

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel = 'light') {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel])
}

// ═══════════════════════════════════════════
//   MACRO SPLIT from calories
// ═══════════════════════════════════════════
export function getMacroTargets(calories: number, goal: string) {
  if (goal === 'gain') return {
    protein: Math.round(calories * 0.28 / 4),
    carbs: Math.round(calories * 0.46 / 4),
    fat: Math.round(calories * 0.26 / 9),
  }
  if (goal === 'lose') return {
    protein: Math.round(calories * 0.36 / 4),
    carbs: Math.round(calories * 0.38 / 4),
    fat: Math.round(calories * 0.26 / 9),
  }
  return {
    protein: Math.round(calories * 0.30 / 4),
    carbs: Math.round(calories * 0.44 / 4),
    fat: Math.round(calories * 0.26 / 9),
  }
}

// ═══════════════════════════════════════════
//   DEFICIENCY ALERTS
// ═══════════════════════════════════════════
export function getDeficiencyAlerts(protein: number, fiber: number, calories: number, targetCalories: number, targetProtein: number) {
  const alerts: { nutrient: string; severity: 'high' | 'medium' | 'low'; suggestion: string; icon: string }[] = []
  if (protein < targetProtein * 0.6) {
    alerts.push({ nutrient: 'Protein', severity: 'high', suggestion: 'Add a protein shake or 150g chicken breast to boost protein by ~37g', icon: '💪' })
  }
  if (fiber < 15) {
    alerts.push({ nutrient: 'Fiber', severity: 'medium', suggestion: 'Add leafy greens, chia seeds, or an apple to increase fiber', icon: '🥦' })
  }
  if (calories < targetCalories * 0.5 && calories > 0) {
    alerts.push({ nutrient: 'Calories', severity: 'low', suggestion: 'You\'re tracking low — consider adding a balanced meal', icon: '⚡' })
  }
  return alerts
}

// ═══════════════════════════════════════════
//   STREAK HEATMAP DATA (last 90 days)
// ═══════════════════════════════════════════
export function generateHeatmapData() {
  const days: { date: string; pct: number }[] = []
  for (let i = 89; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push({
      date: d.toISOString().split('T')[0],
      pct: i < 7 ? 0.3 + Math.random() * 0.7 : Math.random() < 0.65 ? 0.4 + Math.random() * 0.6 : 0,
    })
  }
  return days
}
