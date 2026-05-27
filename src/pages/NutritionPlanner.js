import React, { useState } from 'react'
import { Apple, Info } from 'lucide-react'
import { generateMealPlan } from '../groqClient'

const PHASES = [
  { id:'menstrual',   label:'Menstrual',  days:'Days 1–5',   emoji:'🌹' },
  { id:'follicular',  label:'Follicular', days:'Days 6–13',  emoji:'🌸' },
  { id:'ovulatory',   label:'Ovulatory',  days:'Days 14–16', emoji:'✨' },
  { id:'luteal',      label:'Luteal',     days:'Days 17–28', emoji:'🌙' },
]

const NUTRIENTS = [
  { label:'Iron',      current:8,   goal:18,   unit:'mg',  color:'#f87171', tip:'Low — eat more lentils, spinach, red meat' },
  { label:'Calcium',   current:900, goal:1200, unit:'mg',  color:'#60a5fa', tip:'Good — keep it up with dairy and leafy greens' },
  { label:'Vitamin D', current:400, goal:800,  unit:'IU',  color:'#fbbf24', tip:'Low — consider supplement & sunlight exposure' },
  { label:'Folate',    current:300, goal:400,  unit:'mcg', color:'#34d399', tip:'Nearly there — more leafy greens and legumes' },
  { label:'Omega-3',   current:1.2, goal:1.6,  unit:'g',   color:'#818cf8', tip:'Good — maintain with fatty fish or flaxseeds' },
]

const PREFS = [
  { key:'vegetarian', label:'🌱 Vegetarian' },
  { key:'dairyFree',  label:'🥛 Dairy-Free' },
  { key:'glutenFree', label:'🌾 Gluten-Free' },
]

export default function NutritionPlanner() {
  const [phase, setPhase]   = useState('menstrual')
  const [prefs, setPrefs]   = useState({ vegetarian:false, dairyFree:false, glutenFree:false })
  const [plan, setPlan]     = useState('')
  const [loading, setLd]    = useState(false)
  const [tab, setTab]       = useState('tracker')

  const togglePref = (k) => setPrefs(p => ({ ...p, [k]: !p[k] }))

  const generate = async () => {
    setLd(true); setPlan('')
    const activePref = Object.entries(prefs).filter(([,v])=>v).map(([k])=>k).join(', ') || 'no restrictions'
    const { content } = await generateMealPlan(
      PHASES.find(p=>p.id===phase)?.label,
      activePref
    )
    setPlan(content); setLd(false)
  }

  const TAB_STYLE = (t) => ({
    flex:1, padding:'8px', borderRadius:9, border:'none', cursor:'pointer',
    fontFamily:'var(--font-body)', fontSize:'0.82rem', transition:'all 0.2s',
    background: tab===t ? 'rgba(16,185,129,0.2)' : 'transparent',
    color:      tab===t ? '#34d399' : 'var(--muted)',
    outline:    tab===t ? '1px solid rgba(16,185,129,0.25)' : 'none',
  })

  return (
    <div className="page slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width:40, height:40, borderRadius:12, background:'rgba(16,185,129,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Apple size={18} color="#34d399" />
        </div>
        <div>
          <h1 className="page-title">Smart Nutrition</h1>
          <p style={{ color:'var(--muted)', fontSize:'0.8rem' }}>Cycle-synced personalised meal planning</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="card" style={{ display:'flex', padding:4, borderRadius:12, marginBottom:20, gap:4 }}>
        {[['tracker','Nutrient Tracker'],['planner','Meal Planner']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)} style={TAB_STYLE(t)}>{l}</button>
        ))}
      </div>

      {/* ── NUTRIENT TRACKER ── */}
      {tab === 'tracker' && (
        <div>
          <div className="card-rose mb-4" style={{ padding:14, borderColor:'rgba(16,185,129,0.12)' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
              <Info size={13} color="#34d399" style={{ flexShrink:0, marginTop:2 }} />
              <p style={{ color:'var(--muted)', fontSize:'0.8rem', lineHeight:1.6 }}>
                Women's nutritional needs shift throughout the menstrual cycle. Track your key nutrients below.
              </p>
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {NUTRIENTS.map(({ label, current, goal, unit, color, tip }) => {
              const pct    = Math.min(Math.round((current / goal) * 100), 100)
              const status = pct >= 80 ? 'badge-low' : pct >= 50 ? 'badge-moderate' : 'badge-high'
              return (
                <div key={label} className="card" style={{ padding:14 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
                    <span style={{ fontWeight:600, color:'var(--text)', fontSize:'0.85rem' }}>{label}</span>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ color:'var(--dim)', fontSize:'0.72rem' }}>{current}{unit} / {goal}{unit}</span>
                      <span className={`badge ${status}`}>{pct}%</span>
                    </div>
                  </div>
                  <div className="progress-track" style={{ marginBottom:6 }}>
                    <div className="progress-fill" style={{ width:`${pct}%`, background:color }} />
                  </div>
                  <p style={{ color:'var(--dim)', fontSize:'0.73rem' }}>{tip}</p>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ── MEAL PLANNER ── */}
      {tab === 'planner' && (
        <div>
          {/* Phase selector */}
          <p style={{ color:'var(--muted)', fontSize:'0.83rem', marginBottom:10 }}>Select your current cycle phase:</p>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:16 }}>
            {PHASES.map(({ id, label, days, emoji }) => (
              <button key={id} onClick={() => setPhase(id)}
                style={{ padding:'12px 14px', borderRadius:12, border: phase===id ? '1px solid rgba(16,185,129,0.35)' : '1px solid rgba(255,255,255,0.08)',
                  background: phase===id ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.03)',
                  cursor:'pointer', textAlign:'left', transition:'all 0.2s' }}>
                <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:3 }}>
                  <span style={{ fontSize:'1.1rem' }}>{emoji}</span>
                  <span style={{ fontWeight:600, fontSize:'0.85rem', color: phase===id ? '#34d399' : 'var(--text)' }}>{label}</span>
                </div>
                <div style={{ color:'var(--dim)', fontSize:'0.72rem' }}>{days}</div>
              </button>
            ))}
          </div>

          {/* Dietary preferences */}
          <div className="card" style={{ padding:14, marginBottom:16 }}>
            <p style={{ color:'var(--muted)', fontSize:'0.83rem', marginBottom:10 }}>Dietary preferences:</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
              {PREFS.map(({ key, label }) => (
                <button key={key} onClick={() => togglePref(key)}
                  className={`tag ${prefs[key] ? 'active' : ''}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button className="btn btn-primary w-full mb-5" onClick={generate} disabled={loading}
            style={{ padding:12, justifyContent:'center', background:'linear-gradient(135deg,#10b981,#059669)' }}>
            {loading ? <><div className="spinner" /> Creating plan…</> : '🍽️ Generate Meal Plan'}
          </button>

          {plan && (
            <div className="card-rose" style={{ padding:18, borderColor:'rgba(16,185,129,0.15)' }}>
              <div style={{ fontWeight:600, color:'#34d399', marginBottom:10, display:'flex', alignItems:'center', gap:7 }}>
                <Apple size={14} /> Your Personalised Meal Plan
              </div>
              <p style={{ color:'rgba(245,232,236,0.75)', fontSize:'0.83rem', lineHeight:1.75, whiteSpace:'pre-wrap' }}>{plan}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
