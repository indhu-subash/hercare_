import React, { useState } from 'react'
import { Droplets, Info, AlertCircle } from 'lucide-react'
import { analyzeAnemiaRisk } from '../groqClient'

const QS = [
  { id:'fatigue',       q:'How often do you feel unusually tired or fatigued?',             opts:['Rarely','Sometimes','Often','Always'] },
  { id:'dizziness',     q:'Do you experience dizziness or lightheadedness?',                opts:['Never','Occasionally','Frequently','Very often'] },
  { id:'pale',          q:'Have you noticed paleness in skin, gums, or inner eyelids?',     opts:['No','Slightly','Noticeably','Very pale'] },
  { id:'breath',        q:'Do you get shortness of breath during light activities?',        opts:['Never','Rarely','Sometimes','Often'] },
  { id:'palpitations',  q:'Do you experience heart palpitations?',                          opts:['Never','Rarely','Sometimes','Often'] },
  { id:'cold',          q:'Do you often have cold hands and feet?',                         opts:['No','Sometimes','Yes','Always'] },
  { id:'cravings',      q:'Do you crave non-food items (ice, clay, dirt)?',                 opts:['Never','Rarely','Sometimes','Yes'] },
  { id:'diet',          q:'How would you describe your dietary iron intake?',               opts:['Very good','Moderate','Low','Very low'] },
  { id:'periods',       q:'Do you have heavy menstrual periods?',                           opts:['No/Light','Moderate','Heavy','Very heavy'] },
]

const IRON_FOODS = [
  { name:'Spinach',       icon:'🥬', iron:'2.7mg/100g', tip:'Pair with vitamin C for 3× absorption' },
  { name:'Lentils',       icon:'🫘', iron:'3.3mg/100g', tip:'Great in soups, dals, and salads' },
  { name:'Pumpkin Seeds', icon:'🌱', iron:'8.8mg/100g', tip:'Excellent snack or salad topper' },
  { name:'Dark Chocolate',icon:'🍫', iron:'6.3mg/100g', tip:'70%+ cocoa for maximum iron benefit' },
  { name:'Tofu',          icon:'🧊', iron:'5.4mg/100g', tip:'Great plant-based iron source' },
  { name:'Beef / Lamb',   icon:'🥩', iron:'2.6mg/100g', tip:'Heme iron is most easily absorbed' },
]

export default function AnemiaDetector() {
  const [ans, setAns]     = useState({})
  const [result, setRes]  = useState('')
  const [loading, setLd]  = useState(false)
  const [tab, setTab]     = useState('checker')

  const score   = Object.values(ans).reduce((a, v) => a + (typeof v === 'number' ? v : 0), 0)
  const pct     = Math.round((score / (QS.length * 3)) * 100)
  const risk    = pct < 30 ? 'low' : pct < 60 ? 'moderate' : 'high'
  const riskClr = { low:'#34d399', moderate:'#fbbf24', high:'#f87171' }

  const analyse = async () => {
    setLd(true); setRes('')
    const fmt = Object.entries(ans).map(([id, idx]) => {
      const q = QS.find(x => x.id === id)
      return `${q?.q}: ${q?.opts[idx]}`
    }).join('\n')
    const { content } = await analyzeAnemiaRisk({ responses: fmt, riskScore: pct })
    setRes(content); setLd(false)
  }

  return (
    <div className="page slide-up">
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width:40, height:40, borderRadius:12, background:'rgba(239,68,68,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Droplets size={18} color="#f87171" />
        </div>
        <div>
          <h1 className="page-title">Anemia Detector</h1>
          <p style={{ color:'var(--muted)', fontSize:'0.8rem' }}>AI-powered iron deficiency assessment</p>
        </div>
      </div>

      <div className="card" style={{ display:'flex', padding:4, borderRadius:12, marginBottom:20, gap:4 }}>
        {[['checker','Symptom Checker'],['nutrition','Iron Nutrition']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex:1, padding:'8px', borderRadius:9, border:'none', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:'0.82rem', transition:'all 0.2s',
              background: tab===t ? 'rgba(239,68,68,0.2)' : 'transparent',
              color:       tab===t ? '#f87171' : 'var(--muted)',
              outline:     tab===t ? '1px solid rgba(239,68,68,0.25)' : 'none' }}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'checker' && (
        <div>
          {Object.keys(ans).length > 0 && (
            <div className="card mb-4" style={{ padding:14 }}>
              <div className="flex justify-between items-center mb-2">
                <span style={{ color:'var(--muted)', fontSize:'0.8rem' }}>Risk Indicator</span>
                <span style={{ fontWeight:600, fontSize:'0.85rem', color:riskClr[risk], textTransform:'capitalize' }}>{risk} risk</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width:`${pct}%`, background:riskClr[risk] }} />
              </div>
              <div style={{ textAlign:'right', color:'var(--dim)', fontSize:'0.68rem', marginTop:4 }}>{Object.keys(ans).length}/{QS.length} answered</div>
            </div>
          )}

          <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:16 }}>
            {QS.map(({ id, q, opts }) => (
              <div key={id} className="card" style={{ padding:14 }}>
                <p style={{ color:'rgba(245,232,236,0.72)', fontSize:'0.83rem', marginBottom:10, lineHeight:1.5 }}>{q}</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6 }}>
                  {opts.map((o, i) => (
                    <button key={o} onClick={() => setAns(a => ({ ...a, [id]:i }))}
                      style={{ padding:'7px 10px', borderRadius:8, border: ans[id]===i ? '1px solid rgba(239,68,68,0.35)' : '1px solid rgba(255,255,255,0.08)',
                        background: ans[id]===i ? 'rgba(239,68,68,0.18)' : 'transparent',
                        color: ans[id]===i ? '#f87171' : 'var(--muted)', fontSize:'0.78rem', cursor:'pointer', fontFamily:'var(--font-body)', textAlign:'left', transition:'all 0.2s' }}>
                      {o}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button className="btn btn-primary w-full mb-4" onClick={analyse} disabled={loading || Object.keys(ans).length < 5} style={{ padding:12, justifyContent:'center' }}>
            {loading ? <><div className="spinner" /> Analysing…</> : '🔬 Get AI Assessment'}
          </button>

          {result && (
            <div className="card-rose" style={{ padding:18, borderColor:'rgba(239,68,68,0.15)' }}>
              <div style={{ fontWeight:600, color:'#f87171', marginBottom:10, display:'flex', alignItems:'center', gap:7 }}><Droplets size={14} /> AI Anemia Assessment</div>
              <p style={{ color:'rgba(245,232,236,0.75)', fontSize:'0.83rem', lineHeight:1.7, whiteSpace:'pre-wrap' }}>{result}</p>
              <div style={{ display:'flex', alignItems:'flex-start', gap:6, marginTop:12, paddingTop:10, borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                <AlertCircle size={12} color="#fbbf24" style={{ flexShrink:0, marginTop:2 }} />
                <p style={{ color:'var(--dim)', fontSize:'0.72rem' }}>A blood test (CBC) is required for a confirmed anemia diagnosis.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'nutrition' && (
        <div>
          <div className="card-rose mb-4" style={{ padding:14, borderColor:'rgba(16,185,129,0.12)' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
              <Info size={13} color="#34d399" style={{ flexShrink:0, marginTop:2 }} />
              <p style={{ color:'var(--muted)', fontSize:'0.8rem', lineHeight:1.6 }}>
                Women need <strong style={{ color:'#34d399' }}>18mg of iron daily</strong> (27mg during pregnancy). Pair with vitamin C to boost absorption by up to 3×.
              </p>
            </div>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:10, marginBottom:16 }}>
            {IRON_FOODS.map(({ name, icon, iron, tip }) => (
              <div key={name} className="card" style={{ padding:14 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                  <span style={{ fontSize:'1.5rem' }}>{icon}</span>
                  <div>
                    <div style={{ fontWeight:600, fontSize:'0.85rem', color:'var(--text)' }}>{name}</div>
                    <div style={{ color:'#f87171', fontSize:'0.72rem', fontFamily:'monospace' }}>{iron}</div>
                  </div>
                </div>
                <p style={{ color:'var(--dim)', fontSize:'0.75rem', lineHeight:1.5 }}>{tip}</p>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding:16 }}>
            <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.85rem', marginBottom:10 }}>Absorption Tips</div>
            {[
              { i:'✅', t:'Eat iron-rich foods with vitamin C (oranges, bell peppers, tomatoes)' },
              { i:'✅', t:'Cooking in cast iron pots adds iron to your food' },
              { i:'❌', t:'Avoid coffee/tea 1 hour before and after iron-rich meals' },
              { i:'❌', t:"Don't take calcium supplements alongside iron-rich meals" },
              { i:'💊', t:'Take iron supplements on an empty stomach if tolerated' },
            ].map(({ i, t }) => (
              <div key={t} style={{ display:'flex', alignItems:'flex-start', gap:8, marginBottom:8 }}>
                <span style={{ fontSize:'0.85rem', flexShrink:0 }}>{i}</span>
                <p style={{ color:'var(--muted)', fontSize:'0.78rem', lineHeight:1.55 }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
