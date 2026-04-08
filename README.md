# NutriPlan 2.0 — AI-Powered Nutrition Intelligence

> **The nutrition app that thinks.** Built for hackathon glory. 🏆

[Live Demo](https://nutriplan.vercel.app) · [Video Walkthrough](#)

---

## 🧠 The Problem
80% of people who try to eat healthy give up within 3 weeks because nutrition tracking is **boring, rigid, and gives no feedback**. You log food into a void and nothing talks back.

## 💡 The Solution
NutriPlan 2.0 makes tracking **conversational, visual, and adaptive**:
- 🤖 **Talk to your data** — Ask NutriBot "What should I eat for dinner to hit my protein goal?" and get a personalized answer with your actual intake context
- 📊 **See your patterns** — 5 beautiful Chart.js visualizations including a GitHub-style streak heatmap
- ⚠️ **Deficiency alerts** — AI flags nutritional gaps before they become problems
- 🎯 **Smart goals** — 3-step onboarding sets up your TDEE and macro targets automatically

## 🏆 The Key Innovation
This is the **only nutrition app where your data talks back to you**. NutriBot receives your full daily log context (calories, macros, streak, goal) in every message — it's not a generic chatbot, it's a personalized nutrition coach.

---

## 🚀 Quick Start

```bash
git clone https://github.com/your-username/nutriplan
cd nutriplan
npm install
cp .env.local.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

**Demo Account:** `demo@nutriplan.app` / `Demo123!`

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router, RSC) |
| Auth | Auth.js v5 (Credentials + Google OAuth) |
| AI | Claude claude-opus-4-5 via Anthropic SDK |
| Charts | Chart.js 4 + react-chartjs-2 |
| Styling | Tailwind CSS + CSS Variables design system |
| Fonts | Syne (display) + DM Sans (body) |
| Language | TypeScript |

---

## 📁 Project Structure

```
app/
├── (auth)/sign-in, sign-up       # Auth pages
├── (dashboard)/                  # Protected pages
│   ├── dashboard/                # Main dashboard
│   ├── meal-log/                 # Food logging
│   ├── progress/                 # 5 Chart.js charts
│   ├── ai-coach/                 # Full-page chatbot
│   └── recipes/                  # Recipe browser
├── api/auth/, api/chat/          # API routes
components/
├── dashboard/                    # MacroRing, CalorieCard, etc.
├── chatbot/                      # ChatInterface, ChatMessage
├── auth/                         # SignInForm, SignUpForm
└── ui/                           # AnimatedNumber, GlassCard, etc.
lib/
├── auth.ts                       # NextAuth config
├── db.ts                         # In-memory user store
└── nutrition.ts                  # FOOD_DB, calculators, chart data
```

---

## 🎯 Demo Script (for judges)

1. **Sign up** (15s) — 3-step wizard: name → body stats → goal selection
2. **Dashboard** (15s) — MacroRing updates live, water tracker, AI tip, streak
3. **Log food** (15s) — Search "chicken" → add → watch macros animate
4. **AI Coach** (20s) — Ask "What should I eat to hit my protein goal?" → personalized answer
5. **Progress** (15s) — 5 charts: trend, macro split, radar, weight, heatmap
6. **The pitch** (5s) — "This is the only nutrition app where your data talks back to you"

---

## 🌐 Deployment (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Add env vars: `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ANTHROPIC_API_KEY`
4. Deploy → Add production URL to Google Console (for OAuth)

---

## ⚡ Future Roadmap

- [ ] Prisma + PostgreSQL (replace in-memory store)
- [ ] Barcode scanner (camera API)
- [ ] Wearable sync (Fitbit / Apple Health)
- [ ] Weekly email digest with AI insights
- [ ] Community meal sharing

---

*Built with ❤️ and caffeine for hackathon glory. Go get that W. 🏆*
