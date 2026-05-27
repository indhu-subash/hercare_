import React, { useState } from 'react'
import { Brain, Smile, Meh, Frown, Heart, Wind, Star } from 'lucide-react'
import { getMoodInsight } from '../groqClient'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'

const FEELINGS = ['Anxious','Sad','Tired','Irritable','Hopeful','Grateful','Energetic','Calm','Overwhelmed','Lonely','Happy','Stressed']

const WEEK_DATA = [
  { day:'Mon', mood:5 }, { day:'Tue', mood:6 }, { day:'Wed', mood:4 },
  { day:'Thu', mood:7 }, { day:'Fri', mood:8 }, { day:'Sat', mood:7 }, { day:'Sun', mood:8 },
]

const EXERCISES = [
  { title:'4-7-8 Breathing',      desc:'Inhale 4s, hold 7s, exhale 8s. Repeat 4 times.',                      Icon:Wind,  dur:'3 min', bg:'rgba(99,102,241,0.15)',  ic:'#818cf8' },
  { title:'Body Scan Meditation', desc:'Focus attention slowly from head to toe, releasing all tension.',       Icon:Heart, dur:'5 min', bg:'rgba(240,9,62,0.15)',   ic:'#ff97b0' },
  { title:'Gratitude Journaling', desc:"Write 3 things you're grateful for right now.",                        Icon:Star,  dur:'5 min', bg:'rgba(251,191,36,0.15)', ic:'#fbbf24' },
  { title:'5-4-3-2-1 Grounding', desc:'Name 5 things you see, 4 hear, 3 touch, 2 smell, 1 taste.',           Icon:Smile, dur:'2 min', bg:'rgba(16,185,129,0.15)', ic:'#34d399' },
]

export default function MentalHealth() {
  const [mood, setMood]   = useState(7)
  const [sel, setSel]     = useState([])
  const [notes, setNotes] = useState('')
  const [insight, setIns] = useState('')
  const [loading, setLd]  = useState(false)
  const [saved, setSaved] = useState(false)
  const [tab, setTab]     = useState('tracker')

  const toggle = (f) => setSel(p => p.includes(f) ? p.filter(x => x !== f) : [...p, f])

  const moodIcon  = mood <= 3 ? <Frown size={18} color="#f87171" /> : mood <= 6 ? <Meh size={18} color="#fbbf24" /> : <Smile size={18} color="#34d399" />
  const moodLabel = mood <= 2 ? 'Very Low' : mood <= 4 ? 'Low' : mood <= 6 ? 'Okay' : mood <= 8 ? 'Good' : 'Excellent'

  const getInsight = async () => {
    setLd(true); setIns('')
    const { content } = await getMoodInsight({ mood, feelings: sel, notes, phase: 'luteal phase' })
    setIns(content); setLd(false)
  }

  const TAB_STYLE = (t) => ({
    flex: 1, padding: '8px', borderRadius: 9, border: 'none', cursor: 'pointer',
    fontFamily: 'var(--font-body)', fontSize: '0.82rem', transition: 'all 0.2s',
    background: tab === t ? 'rgba(99,102,241,0.2)' : 'transparent',
    color:      tab === t ? '#818cf8' : 'var(--muted)',
    outline:    tab === t ? '1px solid rgba(99,102,241,0.25)' : 'none',
  })

  return (
    <div className="page slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width:40, height:40, borderRadius:12, background:'rgba(99,102,241,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Brain size={18} color="#818cf8" />
        </div>
        <div>
          <h1 className="page-title">Mental Wellness</h1>
          <p style={{ color:'var(--muted)', fontSize:'0.8rem' }}>Track your mood & emotional health</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="card" style={{ display:'flex', padding:4, borderRadius:12, marginBottom:20, gap:4 }}>
        {[['tracker','Mood Log'],['trends','Trends'],['exercises','Exercises']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)} style={TAB_STYLE(t)}>{l}</button>
        ))}
      </div>

      {/* ── MOOD TRACKER ── */}
      {tab === 'tracker' && (
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {/* Slider */}
          <div className="card" style={{ padding:16 }}>
            <div className="flex justify-between items-center mb-4">
              <span style={{ color:'var(--muted)', fontSize:'0.83rem' }}>How are you feeling today?</span>
              <div className="flex items-center gap-2">
                {moodIcon}
                <span style={{ fontWeight:600, color:'var(--text)', fontSize:'0.85rem' }}>{moodLabel}</span>
              </div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <Frown size={16} color="rgba(245,232,236,0.2)" />
              <input type="range" min={1} max={10} value={mood} onChange={e => setMood(+e.target.value)} style={{ flex:1 }} />
              <Smile size={16} color="rgba(245,232,236,0.2)" />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', color:'var(--dim)', fontSize:'0.7rem', marginTop:4, padding:'0 4px' }}>
              <span>1</span>
              <span style={{ fontWeight:700, fontSize:'1.1rem', color:'#818cf8' }}>{mood}</span>
              <span>10</span>
            </div>
          </div>

          {/* Feelings */}
          <div className="card" style={{ padding:16 }}>
            <p style={{ color:'var(--muted)', fontSize:'0.83rem', marginBottom:10 }}>
              What are you feeling? <span style={{ color:'var(--dim)', fontSize:'0.72rem' }}>(select all that apply)</span>
            </p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {FEELINGS.map(f => (
                <button key={f} onClick={() => toggle(f)} className={`tag ${sel.includes(f) ? 'active' : ''}`}>{f}</button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label style={{ fontSize:'0.72rem', color:'var(--dim)', display:'block', marginBottom:5 }}>Notes (optional)</label>
            <textarea className="input" value={notes} onChange={e => setNotes(e.target.value)}
              placeholder="How was your day? Any thoughts you want to capture…"
              rows={3} style={{ resize:'none', lineHeight:1.6 }} />
          </div>

          {/* Actions */}
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-ghost" style={{ flex:1, justifyContent:'center' }}
              onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000) }}>
              {saved ? '✓ Saved!' : 'Save Log'}
            </button>
            <button className="btn btn-primary" style={{ flex:1, justifyContent:'center', background:'linear-gradient(135deg,#6366f1,#4f46e5)' }}
              onClick={getInsight} disabled={loading}>
              {loading ? <><div className="spinner" /> Thinking…</> : '✨ AI Insight'}
            </button>
          </div>

          {insight && (
            <div className="card-rose" style={{ padding:18, borderColor:'rgba(99,102,241,0.15)' }}>
              <div style={{ fontWeight:600, color:'#818cf8', marginBottom:10, display:'flex', alignItems:'center', gap:7 }}>
                <Brain size={14} /> Wellness Insight
              </div>
              <p style={{ color:'rgba(145, 111, 121, 0.75)', fontSize:'0.83rem', lineHeight:1.7, whiteSpace:'pre-wrap' }}>{insight}</p>
            </div>
          )}
        </div>
      )}

      {/* ── TRENDS ── */}
      {tab === 'trends' && (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <div className="card" style={{ padding:18 }}>
            <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.9rem', marginBottom:4 }}>7-Day Mood Trend</div>
            <p style={{ color:'var(--dim)', fontSize:'0.75rem', marginBottom:14 }}>Your emotional wellness this week</p>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart data={WEEK_DATA}>
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.15)"
                  tick={{ fill:'rgba(245,232,236,0.4)', fontSize:11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background:'#1a0a0f', border:'1px solid rgba(255,255,255,0.08)', borderRadius:8, fontSize:11, color:'#fff' }} />
                <Area type="monotone" dataKey="mood" stroke="#818cf8" fill="rgba(129,140,248,0.12)"
                  strokeWidth={2} dot={{ fill:'#818cf8', strokeWidth:0, r:3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
            {[
              { l:'Avg Mood', v:'7.0', e:'📈' },
              { l:'Best Day', v:'Sat', e:'⭐' },
              { l:'Logs This Week', v:'7', e:'📋' },
            ].map(({ l, v, e }) => (
              <div key={l} className="card" style={{ padding:14, textAlign:'center' }}>
                <div style={{ fontSize:'1.5rem', marginBottom:6 }}>{e}</div>
                <div className="font-display" style={{ fontSize:'1.7rem', color:'var(--text)', lineHeight:1 }}>{v}</div>
                <div style={{ color:'var(--dim)', fontSize:'0.68rem', marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── EXERCISES ── */}
      {tab === 'exercises' && (
        <div>
          <p style={{ color:'var(--muted)', fontSize:'0.82rem', marginBottom:14 }}>
            Science-backed techniques for stress relief and mental clarity
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {EXERCISES.map(({ title, desc, Icon, dur, bg, ic }) => (
              <div key={title} className="card" style={{ padding:14, cursor:'pointer' }}>
                <div style={{ display:'flex', alignItems:'flex-start', gap:14 }}>
                  <div style={{ width:40, height:40, borderRadius:11, background:bg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Icon size={18} color={ic} />
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:5 }}>
                      <span style={{ fontWeight:600, color:'var(--text)', fontSize:'0.85rem' }}>{title}</span>
                      <span style={{ color:'var(--dim)', fontSize:'0.72rem' }}>{dur}</span>
                    </div>
                    <p style={{ color:'var(--muted)', fontSize:'0.78rem', lineHeight:1.55 }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
