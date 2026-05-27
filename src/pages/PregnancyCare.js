import React, { useState } from 'react'
import { Baby, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { getPregnancyAnswer } from '../groqClient'

const WEEKLY = {
  4:  { size:'Poppy seed',  weight:'< 1g',  dev:'The fertilised egg has implanted in your uterus. The embryo is forming layer by layer.' },
  8:  { size:'Kidney bean', weight:'1g',    dev:'Major organs are forming. Tiny fingers and toes are beginning to appear.' },
  12: { size:'Lime',        weight:'14g',   dev:'All major organs are now formed. Baby can make facial expressions.' },
  16: { size:'Avocado',     weight:'100g',  dev:'You may start to feel movement. Baby can hear sounds from outside.' },
  20: { size:'Banana',      weight:'300g',  dev:"Halfway there! Baby has eyebrows and can swallow amniotic fluid." },
  24: { size:'Corn',        weight:'600g',  dev:"Baby's lungs are developing rapidly. The face is now fully formed." },
  28: { size:'Eggplant',    weight:'1kg',   dev:'Baby can open and close eyes. The brain is developing at a rapid pace.' },
  32: { size:'Squash',      weight:'1.7kg', dev:'Baby is practising breathing movements. Gaining weight rapidly.' },
  36: { size:'Papaya',      weight:'2.6kg', dev:"Nearly full term. Baby is moving into position for birth." },
  40: { size:'Watermelon',  weight:'3.4kg', dev:'Full term! Baby is fully developed and ready to meet you.' },
}

const NUTRITION = {
  1: ['Folic acid (400–800mcg daily) prevents neural tube defects','Iron-rich foods support increased blood supply','Avoid raw fish, soft cheeses, deli meats','Small, frequent meals to manage nausea','Stay hydrated — 8–10 glasses water daily'],
  2: ['Increase calories by ~300/day for baby growth','Calcium (1000mg) for bone development','Omega-3 fatty acids support brain development','Iron remains important throughout pregnancy','Vitamin D aids calcium absorption'],
  3: ['Extra protein supports your baby\'s growth spurt','Smaller meals as uterus presses on stomach','Fibre-rich foods prevent common constipation','Continue iron and calcium supplementation','Limit sodium to reduce swelling and bloating'],
}

const EMERGENCY = [
  'Heavy vaginal bleeding',
  'Severe abdominal cramping or pain',
  'Severe headache with vision changes',
  'Signs of preeclampsia (swelling, very high BP)',
  'Decreased or no fetal movement (after 20 weeks)',
  'Fever over 38°C (100.4°F)',
  'Painful urination with fever',
]

export default function PregnancyCare() {
  const [week, setWeek]       = useState(12)
  const [tab, setTab]         = useState('guide')
  const [question, setQ]      = useState('')
  const [answer, setAns]      = useState('')
  const [loading, setLd]      = useState(false)
  const [emergency, setEmg]   = useState(false)

  const trimester = week <= 13 ? 1 : week <= 26 ? 2 : 3
  const trimLabel = ['','First','Second','Third'][trimester]

  const nearest = Object.keys(WEEKLY).reduce((prev, curr) =>
    Math.abs(+curr - week) < Math.abs(+prev - week) ? curr : prev
  )
  const info = WEEKLY[nearest]

  const ask = async () => {
    if (!question.trim()) return
    setLd(true); setAns('')
    const { content } = await getPregnancyAnswer(question, week)
    setAns(content); setLd(false)
  }

  const TAB_STYLE = (t) => ({
    flex:1, padding:'8px', borderRadius:9, border:'none', cursor:'pointer',
    fontFamily:'var(--font-body)', fontSize:'0.82rem', transition:'all 0.2s',
    background: tab===t ? 'rgba(139,92,246,0.2)' : 'transparent',
    color:      tab===t ? '#a78bfa' : 'var(--muted)',
    outline:    tab===t ? '1px solid rgba(139,92,246,0.25)' : 'none',
  })

  return (
    <div className="page slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width:40, height:40, borderRadius:12, background:'rgba(139,92,246,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Baby size={18} color="#a78bfa" />
        </div>
        <div>
          <h1 className="page-title">Pregnancy Care</h1>
          <p style={{ color:'var(--muted)', fontSize:'0.8rem' }}>Week-by-week guidance & support</p>
        </div>
      </div>

      {/* Week slider */}
      <div className="card mb-5" style={{ padding:18 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
          <span style={{ color:'var(--muted)', fontSize:'0.83rem' }}>Current Week</span>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span className="font-display gradient-text" style={{ fontSize:'2.2rem', lineHeight:1 }}>{week}</span>
            <span style={{ color:'var(--dim)', fontSize:'0.85rem' }}>/ 40</span>
          </div>
        </div>
        <input type="range" min={1} max={40} value={week} onChange={e => setWeek(+e.target.value)} style={{ width:'100%', marginBottom:8 }} />
        <div style={{ display:'flex', justifyContent:'space-between' }}>
          {['1st Trimester','2nd Trimester','3rd Trimester'].map((t,i) => (
            <span key={t} style={{ fontSize:'0.7rem', fontWeight: trimester===i+1 ? 600 : 400, color: trimester===i+1 ? '#a78bfa' : 'rgba(245,232,236,0.22)' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="card" style={{ display:'flex', padding:4, borderRadius:12, marginBottom:20, gap:4 }}>
        {[['guide','Weekly Guide'],['nutrition','Nutrition'],['ask','Ask AI']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)} style={TAB_STYLE(t)}>{l}</button>
        ))}
      </div>

      {/* ── WEEKLY GUIDE ── */}
      {tab === 'guide' && (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <div className="card" style={{ padding:18 }}>
            <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.9rem', marginBottom:14 }}>Week {week} — Your Baby</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 }}>
              <div className="card-rose" style={{ padding:12, textAlign:'center' }}>
                <div style={{ fontSize:'1.8rem', marginBottom:4 }}>🌱</div>
                <div style={{ color:'var(--dim)', fontSize:'0.7rem', marginBottom:3 }}>Size</div>
                <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.85rem' }}>{info.size}</div>
              </div>
              <div className="card-rose" style={{ padding:12, textAlign:'center' }}>
                <div style={{ fontSize:'1.8rem', marginBottom:4 }}>⚖️</div>
                <div style={{ color:'var(--dim)', fontSize:'0.7rem', marginBottom:3 }}>Weight</div>
                <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.85rem' }}>{info.weight}</div>
              </div>
            </div>
            <div className="card-rose" style={{ padding:12 }}>
              <p style={{ color:'var(--muted)', fontSize:'0.83rem', lineHeight:1.6 }}>{info.dev}</p>
            </div>
          </div>

          {/* Emergency signs */}
          <div className="card" style={{ borderColor:'rgba(240,9,62,0.15)', overflow:'hidden' }}>
            <button onClick={() => setEmg(e => !e)}
              style={{ width:'100%', padding:'14px 16px', display:'flex', justifyContent:'space-between', alignItems:'center', background:'none', border:'none', cursor:'pointer' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <AlertCircle size={14} color="#f87171" />
                <span style={{ fontWeight:600, color:'#f87171', fontSize:'0.83rem' }}>Emergency Warning Signs</span>
              </div>
              {emergency ? <ChevronUp size={14} color="rgba(245,232,236,0.4)" /> : <ChevronDown size={14} color="rgba(245,232,236,0.4)" />}
            </button>
            {emergency && (
              <div style={{ padding:'0 16px 16px' }}>
                {EMERGENCY.map(s => (
                  <div key={s} style={{ display:'flex', gap:7, marginBottom:7 }}>
                    <span style={{ color:'#f87171', fontSize:'0.75rem', flexShrink:0 }}>⚠</span>
                    <p style={{ color:'var(--muted)', fontSize:'0.78rem' }}>{s}</p>
                  </div>
                ))}
                <p style={{ color:'#f87171', fontSize:'0.75rem', fontWeight:600, marginTop:8 }}>
                  Call your doctor or emergency services immediately.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── NUTRITION ── */}
      {tab === 'nutrition' && (
        <div>
          <div className="card-rose mb-4" style={{ padding:14, borderColor:'rgba(139,92,246,0.15)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
              <Baby size={13} color="#a78bfa" />
              <span style={{ fontWeight:600, color:'#a78bfa', fontSize:'0.83rem' }}>{trimLabel} Trimester Nutrition</span>
            </div>
            <p style={{ color:'var(--dim)', fontSize:'0.75rem' }}>Weeks {trimester===1?'1–13':trimester===2?'14–26':'27–40'}</p>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {NUTRITION[trimester].map(tip => (
              <div key={tip} className="card" style={{ padding:14, display:'flex', alignItems:'flex-start', gap:10 }}>
                <span style={{ color:'#a78bfa', fontSize:'0.9rem', flexShrink:0, marginTop:1 }}>✦</span>
                <p style={{ color:'rgba(245,232,236,0.7)', fontSize:'0.83rem', lineHeight:1.6 }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ASK AI ── */}
      {tab === 'ask' && (
        <div>
          <div className="card-rose mb-4" style={{ padding:14, borderColor:'rgba(139,92,246,0.12)' }}>
            <p style={{ color:'var(--muted)', fontSize:'0.8rem', lineHeight:1.6 }}>
              Ask any pregnancy question. HerCare AI knows you're at week {week} of your pregnancy.
            </p>
          </div>

          <textarea className="input mb-3" value={question} onChange={e => setQ(e.target.value)}
            placeholder="e.g. Is it normal to feel this tired? What foods should I avoid?"
            rows={3} style={{ resize:'none', lineHeight:1.6 }} />

          <button className="btn btn-primary w-full mb-4" onClick={ask} disabled={loading || !question.trim()}
            style={{ padding:12, justifyContent:'center', background:'linear-gradient(135deg,#9333ea,#7c3aed)' }}>
            {loading ? <><div className="spinner" /> Getting answer…</> : '🤰 Ask HerCare AI'}
          </button>

          {answer && (
            <div className="card-rose" style={{ padding:18, borderColor:'rgba(139,92,246,0.15)' }}>
              <div style={{ fontWeight:600, color:'#a78bfa', marginBottom:10, display:'flex', alignItems:'center', gap:7 }}>
                <Baby size={14} /> Answer
              </div>
              <p style={{ color:'rgba(245,232,236,0.75)', fontSize:'0.83rem', lineHeight:1.75, whiteSpace:'pre-wrap' }}>{answer}</p>
              <p style={{ color:'var(--dim)', fontSize:'0.7rem', marginTop:10, paddingTop:10, borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                Always follow your OB/GYN's advice for your specific pregnancy.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
