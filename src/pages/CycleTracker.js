import React, { useState } from 'react'
import { CalendarHeart, ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { analyzePCOSRisk } from '../groqClient'

const DAYS   = ['Su','Mo','Tu','We','Th','Fr','Sa']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

const PCOS_QS = [
  { id:'irregular',   q:'Do you have irregular periods (>35 days or <21 days)?' },
  { id:'heavy',       q:'Do you experience heavy or prolonged bleeding?' },
  { id:'acne',        q:'Do you have severe acne or very oily skin?' },
  { id:'hairLoss',    q:'Do you experience hair thinning or loss?' },
  { id:'weightGain',  q:'Unexplained weight gain, especially around your midsection?' },
  { id:'hairGrowth',  q:'Excess hair on face, chest, or back?' },
]

function getDays(y, m) { return new Date(y, m + 1, 0).getDate() }
function getFirst(y, m) { return new Date(y, m, 1).getDay() }

export default function CycleTracker() {
  const today  = new Date()
  const [view, setView]         = useState({ year: today.getFullYear(), month: today.getMonth() })
  const [periodDays, setPeriod] = useState(new Set())
  const [tab, setTab]           = useState('calendar')
  const [cycleLen, setCycleLen] = useState(28)
  const [lastPeriod, setLast]   = useState(today.toISOString().split('T')[0])
  const [pcosAns, setPcosAns]   = useState({})
  const [pcosResult, setPcosRes]= useState('')
  const [loading, setLoading]   = useState(false)

  const { year, month } = view
  const daysInMonth = getDays(year, month)
  const firstDay    = getFirst(year, month)

  const prev = () => setView(v => v.month === 0 ? { year:v.year-1, month:11 } : { ...v, month:v.month-1 })
  const next = () => setView(v => v.month === 11 ? { year:v.year+1, month:0 } : { ...v, month:v.month+1 })

  const toggle = (d) => {
    const k = `${year}-${month}-${d}`
    setPeriod(p => { const n = new Set(p); n.has(k) ? n.delete(k) : n.add(k); return n })
  }

  const getDayType = (d) => {
    if (periodDays.has(`${year}-${month}-${d}`)) return 'period'
    const date = new Date(year, month, d)
    const last = new Date(lastPeriod)
    const diff = Math.floor((date - last) / 86400000)
    const cd   = ((diff % cycleLen) + cycleLen) % cycleLen
    if (cd >= 12 && cd <= 16) return 'ovulation'
    if (cd >= 24)             return 'pms'
    return 'normal'
  }

  const dayStyle = (type, isToday) => {
    const base = { width:34, height:34, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.8rem', cursor:'pointer', transition:'all 0.2s', margin:'0 auto' }
    if (type === 'period')    return { ...base, background:'rgba(240,9,62,0.8)', color:'#fff', fontWeight:600 }
    if (type === 'ovulation') return { ...base, background:'rgba(52,211,153,0.2)', color:'#34d399', border:'1px solid rgba(52,211,153,0.3)' }
    if (type === 'pms')       return { ...base, background:'rgba(139,92,246,0.2)', color:'#a78bfa' }
    if (isToday)              return { ...base, border:'1px solid rgba(240,9,62,0.4)', color:'#fff' }
    return { ...base, color:'rgba(245,232,236,0.4)' }
  }

  const runPcos = async () => {
    setLoading(true); setPcosRes('')
    const fmt = Object.entries(pcosAns).map(([id, v]) => {
      const q = PCOS_QS.find(x => x.id === id)
      return `${q?.q}: ${v}`
    }).join('\n')
    const { content } = await analyzePCOSRisk({ responses: fmt })
    setPcosRes(content); setLoading(false)
  }

  const nextPeriod = () => {
    const d = new Date(lastPeriod); d.setDate(d.getDate() + cycleLen)
    return d.toLocaleDateString('en-US',{ month:'short', day:'numeric' })
  }
  const ovulationWindow = () => {
    const s = new Date(lastPeriod); s.setDate(s.getDate() + cycleLen - 16)
    const e = new Date(lastPeriod); e.setDate(e.getDate() + cycleLen - 12)
    return `${s.toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${e.toLocaleDateString('en-US',{month:'short',day:'numeric'})}`
  }

  return (
    <div className="page slide-up">
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width:40, height:40, borderRadius:12, background:'rgba(236,72,153,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <CalendarHeart size={18} color="#f472b6" />
        </div>
        <div>
          <h1 className="page-title">Cycle Tracker</h1>
          <p style={{ color:'var(--muted)', fontSize:'0.8rem' }}>Track periods, ovulation & PCOS risk</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="card" style={{ display:'flex', padding:4, borderRadius:12, marginBottom:20, gap:4 }}>
        {[['calendar','Calendar'],['insights','Insights'],['pcos','PCOS Check']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex:1, padding:'8px', borderRadius:9, border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:'0.82rem', transition:'all 0.2s',
              background: tab===t ? 'rgba(236,72,153,0.2)' : 'transparent',
              color:       tab===t ? '#f472b6' : 'var(--muted)',
              outline:     tab===t ? '1px solid rgba(236,72,153,0.25)' : 'none' }}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'calendar' && (
        <>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16 }}>
            <div className="card" style={{ padding:12 }}>
              <label style={{ fontSize:'0.7rem', color:'var(--dim)', display:'block', marginBottom:5 }}>Cycle Length (days)</label>
              <input className="input" type="number" min={21} max={45} value={cycleLen} onChange={e => setCycleLen(+e.target.value)} style={{ padding:'8px 12px' }} />
            </div>
            <div className="card" style={{ padding:12 }}>
              <label style={{ fontSize:'0.7rem', color:'var(--dim)', display:'block', marginBottom:5 }}>Last Period Start</label>
              <input className="input" type="date" value={lastPeriod} onChange={e => setLast(e.target.value)} style={{ padding:'8px 12px' }} />
            </div>
          </div>

          <div className="card" style={{ padding:18 }}>
            <div className="flex items-center justify-between mb-4">
              <button onClick={prev} style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', padding:6 }}><ChevronLeft size={18} /></button>
              <span className="font-display" style={{ fontSize:'1.2rem', color:'var(--text)' }}>{MONTHS[month]} {year}</span>
              <button onClick={next} style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', padding:6 }}><ChevronRight size={18} /></button>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', marginBottom:6 }}>
              {DAYS.map(d => <div key={d} style={{ textAlign:'center', color:'var(--dim)', fontSize:'0.72rem', padding:'4px 0' }}>{d}</div>)}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', rowGap:4 }}>
              {Array(firstDay).fill(null).map((_,i) => <div key={`e${i}`} />)}
              {Array(daysInMonth).fill(null).map((_,i) => {
                const d = i + 1
                const isToday = d===today.getDate() && month===today.getMonth() && year===today.getFullYear()
                const type = getDayType(d)
                return (
                  <div key={d} style={{ padding:'3px 0' }} onClick={() => toggle(d)}>
                    <div style={dayStyle(type, isToday)}>{d}</div>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-4" style={{ marginTop:16, paddingTop:14, borderTop:'1px solid rgba(255,255,255,0.05)', flexWrap:'wrap' }}>
              {[{c:'rgba(240,9,62,0.8)',l:'Period'},{c:'rgba(52,211,153,0.35)',l:'Ovulation'},{c:'rgba(139,92,246,0.35)',l:'PMS'}].map(({c,l})=>(
                <div key={l} style={{ display:'flex', alignItems:'center', gap:6 }}>
                  <div style={{ width:10, height:10, borderRadius:'50%', background:c }} />
                  <span style={{ color:'var(--dim)', fontSize:'0.72rem' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <p style={{ color:'var(--dim)', fontSize:'0.7rem', marginTop:8, display:'flex', alignItems:'center', gap:5 }}>
            <Info size={11} /> Tap a day to mark it as a period day
          </p>
        </>
      )}

      {tab === 'insights' && (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {[
            { label:'Cycle Length', value:`${cycleLen} days`, note: cycleLen>=21&&cycleLen<=35?'Normal':'Outside typical range', ok:cycleLen>=21&&cycleLen<=35 },
            { label:'Next Period (est.)', value:nextPeriod(), note:'Based on last period', ok:true },
            { label:'Ovulation Window', value:ovulationWindow(), note:'Fertile window', ok:true },
          ].map(({ label, value, note, ok }) => (
            <div key={label} className="card flex items-center justify-between" style={{ padding:14 }}>
              <div>
                <div style={{ color:'var(--dim)', fontSize:'0.72rem', marginBottom:4 }}>{label}</div>
                <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.9rem' }}>{value}</div>
              </div>
              <span className={`badge ${ok?'badge-low':'badge-moderate'}`}>{note}</span>
            </div>
          ))}
          <div className="card-rose" style={{ padding:14, borderColor:'rgba(99,102,241,0.12)' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
              <Info size={13} color="#818cf8" style={{ flexShrink:0, marginTop:2 }} />
              <p style={{ color:'var(--muted)', fontSize:'0.78rem', lineHeight:1.6 }}>
                These are estimates based on average patterns. Stress, illness, and lifestyle factors can affect your cycle. Consult a gynecologist for personalised guidance.
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'pcos' && (
        <div>
          <div className="card-rose mb-4" style={{ padding:14, borderColor:'rgba(236,72,153,0.12)' }}>
            <p style={{ color:'var(--muted)', fontSize:'0.8rem', lineHeight:1.6 }}>Answer a few questions for an AI PCOS risk assessment. This is not a diagnosis — always consult a healthcare provider.</p>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:16 }}>
            {PCOS_QS.map(({ id, q }) => (
              <div key={id} className="card" style={{ padding:14 }}>
                <p style={{ color:'rgba(245,232,236,0.7)', fontSize:'0.83rem', marginBottom:10, lineHeight:1.5 }}>{q}</p>
                <div style={{ display:'flex', gap:7 }}>
                  {['Yes','No','Sometimes'].map(opt => (
                    <button key={opt} onClick={() => setPcosAns(a => ({ ...a, [id]:opt }))}
                      className="btn" style={{ padding:'6px 14px', fontSize:'0.78rem',
                        background: pcosAns[id]===opt ? 'rgba(236,72,153,0.2)' : 'transparent',
                        border: pcosAns[id]===opt ? '1px solid rgba(236,72,153,0.3)' : '1px solid rgba(255,255,255,0.1)',
                        color: pcosAns[id]===opt ? '#f472b6' : 'var(--muted)' }}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button className="btn btn-primary w-full mb-4" onClick={runPcos} disabled={loading || Object.keys(pcosAns).length < 3} style={{ padding:'12px', justifyContent:'center' }}>
            {loading ? <><div className="spinner" /> Analysing…</> : '✨ Analyse PCOS Risk'}
          </button>

          {pcosResult && (
            <div className="card-rose" style={{ padding:18, borderColor:'rgba(236,72,153,0.15)' }}>
              <div style={{ fontWeight:600, color:'#f472b6', marginBottom:10, display:'flex', alignItems:'center', gap:7 }}>
                <CalendarHeart size={15} /> AI Assessment
              </div>
              <p style={{ color:'rgba(245,232,236,0.75)', fontSize:'0.83rem', lineHeight:1.7, whiteSpace:'pre-wrap' }}>{pcosResult}</p>
              <p style={{ color:'var(--dim)', fontSize:'0.7rem', marginTop:10, paddingTop:10, borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                ⚠️ AI-generated information — not a medical diagnosis. Please consult a gynecologist.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
