# 💗 HerCare – AI-Powered Women's Health Companion

A full-stack React (Create React App) web app with Supabase auth/database and Groq AI.

---

## 📁 Your Existing Files → What Changed

| Your file | Status |
|---|---|
| `src/pages/Login.js` | ✅ Upgraded with full sign-in/sign-up UI |
| `src/pages/Dashboard.js` | ✅ Upgraded with charts, health cards, tips |
| `src/pages/Chatbot.js` | ✅ Upgraded with Groq streaming AI |
| `src/supabaseClient.js` | ✅ Upgraded with full DB helpers |
| `src/App.js` | ✅ Upgraded with routing + auth context |
| `src/App.css` | ✅ Upgraded with sidebar layout |
| `src/index.css` | ✅ Upgraded with full design system |

**New files added:**
- `src/groqClient.js` — Groq AI helper
- `src/components/Sidebar.js` — Navigation
- `src/components/TopBar.js` — Mobile header
- `src/pages/CycleTracker.js`
- `src/pages/AnemiaDetector.js`
- `src/pages/MentalHealth.js`
- `src/pages/NutritionPlanner.js`
- `src/pages/BreastHealth.js`
- `src/pages/PregnancyCare.js`
- `src/pages/LandingPage.js`

---

## ⚡ Setup (3 steps)

### 1. Copy new files into your project
Replace/add all files from this zip into your existing HerCare project folder.

### 2. Install new dependencies
```bash
npm install react-router-dom recharts lucide-react @supabase/supabase-js
```

### 3. Update your `.env` file
```env
REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
REACT_APP_GROQ_API_KEY=your-groq-api-key
```

> Get Groq API key free at [console.groq.com](https://console.groq.com)

### 4. Run Supabase schema
Paste `supabase-schema.sql` into your Supabase SQL Editor and run it.

### 5. Start the app
```bash
npm start
```

---

## 🚀 Deploy to Netlify

```bash
npm run build
```
Then drag the `/build` folder to [netlify.com/drop](https://app.netlify.com/drop)

**Or connect GitHub → Netlify for auto-deploy:**
- Build command: `npm run build`
- Publish directory: `build`
- Add your 3 env vars in Site Settings → Environment Variables
