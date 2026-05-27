import React, { useState } from 'react'
import { Ribbon, CheckCircle2, Circle, AlertCircle, Bell, ChevronDown, ChevronUp } from 'lucide-react'
import { getBreastHealthAdvice } from '../groqClient'

const EXAM_STEPS = [
  { step:1, title:'Visual – Arms Down',    desc:'Stand before a mirror, arms at sides. Note changes in size, shape, skin texture, or nipple appearance.' },
  { step:2, title:'Visual – Arms Raised',  desc:'Raise both arms overhead. Look for dimpling, bulging, or changes from step 1.' },
  { step:3, title:'Nipple Check',          desc:'Look for discharge, inversion, or direction changes. Gently squeeze each nipple.' },
  { step:4, title:'Lying Down – Right',    desc:'Lie down, right arm behind head. Use left hand in small circles to cover the entire right breast.' },
  { step:5, title:'Lying Down – Left',     desc:'Repeat with left arm behind head using your right hand to examine the left breast.' },
  { step:6, title:'Underarm Check',        desc:'Feel each armpit for lumps or changes while sitting or standing.' },
]

const SYMPTOMS = [
  'New lump or thickening in breast or armpit',
  'Change in size, shape, or appearance',
  'Skin dimpling, puckering, or redness',
  'Nipple discharge (non-milk)',
  'Nipple inversion or direction change',
  'Persistent breast pain or tenderness',
  'Skin that looks like orange peel',
]

const GUIDELINES = [
  { age:"20s–30s",   rec:'Monthly self-exams. Clinical exam every 3 years.' },
  { age:"40+",       rec:'Monthly self-exams. Annual mammogram recommended.' },
  { age:"High Risk", rec:'Discuss earlier or more frequent screening with your doctor.' },
]

export default function BreastHealth() {
  const [done, setDone]       = useState(new Set())
  const [reported, setRep]    = useState(new Set())
  const [advice, setAdvice]   = useState('')
  const [loading, setLd]      = useState(false)
  const [tab, setTab]         = useState('exam')
  const [lastExam, setLast]   = useState('')
  const [expanded, setExp]    = useState(false)

  const toggleStep = (s) => setDone(p => { const n = new Set(p); n.has(s) ? n.delete(s) : n.add(s); return n })
  const toggleSym  = (s) => setRep(p  => { const n = new Set(p); n.has(s) ? n.delete(s) : n.add(s); return n })

  const progress = Math.round((done.size / EXAM_STEPS.length) * 100)

  const getAdvice = async () => {
    setLd(true); setAdvice('')
    const { content } = await getBreastHealthAdvice([...reported])
    setAdvice(content); setLd(false)
  }

  const nextExamDate = () => {
    if (!lastExam) return null
    const d = new Date(lastExam)
    d.setMonth(d.getMonth() + 1)
    return d.toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' })
  }

  const TAB_STYLE = (t) => ({
    flex:1, padding:'8px', borderRadius:9, border:'none', cursor:'pointer',
    fontFamily:'var(--font-body)', fontSize:'0.82rem', transition:'all 0.2s',
    background: tab===t ? 'rgba(240,9,62,0.2)' : 'transparent',
    color:      tab===t ? '#ff97b0' : 'var(--muted)',
    outline:    tab===t ? '1px solid rgba(240,9,62,0.25)' : 'none',
  })

  return (
    <div className="page slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width:40, height:40, borderRadius:12, background:'rgba(240,9,62,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Ribbon size={18} color="#ff97b0" />
        </div>
        <div>
          <h1 className="page-title">Breast Health</h1>
          <p style={{ color:'var(--muted)', fontSize:'0.8rem' }}>Self-exam guidance & symptom tracking</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="card" style={{ display:'flex', padding:4, borderRadius:12, marginBottom:20, gap:4 }}>
        {[['exam','Self-Exam Guide'],['symptoms','Symptom Check'],['reminders','Reminders']].map(([t,l]) => (
          <button key={t} onClick={() => setTab(t)} style={TAB_STYLE(t)}>{l}</button>
        ))}
      </div>

      {/* ── SELF-EXAM ── */}
      {tab === 'exam' && (
        <div>
          <div className="card-rose mb-4" style={{ padding:14, borderColor:'rgba(255,97,176,0.12)' }}>
            <p style={{ color:'var(--muted)', fontSize:'0.8rem', lineHeight:1.6 }}>
              Regular self-exams help you know what's normal so you can spot changes early. Best done 3–5 days after your period ends.
            </p>
          </div>

          {done.size > 0 && (
            <div className="card mb-4" style={{ padding:14 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
                <span style={{ color:'var(--muted)', fontSize:'0.82rem' }}>Exam Progress</span>
                <span style={{ fontWeight:600, color:'var(--text)' }}>{progress}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width:`${progress}%`, background:'linear-gradient(90deg,#f0093e,#f472b6)' }} />
              </div>
            </div>
          )}

          <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:16 }}>
            {EXAM_STEPS.map(({ step, title, desc }) => {
              const isDone = done.has(step)
              return (
                <div key={step} className="card" style={{ padding:14, cursor:'pointer', borderColor: isDone ? 'rgba(240,9,62,0.22)' : undefined, background: isDone ? 'rgba(240,9,62,0.05)' : undefined }}
                  onClick={() => toggleStep(step)}>
                  <div style={{ display:'flex', alignItems:'flex-start', gap:12 }}>
                    <div style={{ flexShrink:0, marginTop:2 }}>
                      {isDone ? <CheckCircle2 size={18} color="#f0093e" /> : <Circle size={18} color="rgba(245,232,236,0.2)" />}
                    </div>
                    <div>
                      <div style={{ fontSize:'0.68rem', color:'rgba(240,9,62,0.5)', marginBottom:2 }}>Step {step}</div>
                      <div style={{ fontWeight:600, fontSize:'0.85rem', color: isDone ? '#ff97b0' : 'var(--text)', marginBottom:4 }}>{title}</div>
                      <p style={{ color:'var(--muted)', fontSize:'0.78rem', lineHeight:1.55 }}>{desc}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {done.size === EXAM_STEPS.length && (
            <div className="card-rose" style={{ padding:16, borderColor:'rgba(52,211,153,0.18)', textAlign:'center' }}>
              <div style={{ fontSize:'2rem', marginBottom:6 }}>🎉</div>
              <div style={{ fontWeight:600, color:'#34d399', fontSize:'0.9rem' }}>Exam Complete!</div>
              <p style={{ color:'var(--muted)', fontSize:'0.78rem', marginTop:4 }}>Great job. Set a reminder for next month!</p>
            </div>
          )}
        </div>
      )}

      {/* ── SYMPTOM CHECK ── */}
      {tab === 'symptoms' && (
        <div>
          <div className="card-rose mb-4" style={{ padding:14, borderColor:'rgba(251,191,36,0.12)' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
              <AlertCircle size={13} color="#fbbf24" style={{ flexShrink:0, marginTop:2 }} />
              <p style={{ color:'var(--muted)', fontSize:'0.8rem', lineHeight:1.6 }}>
                Tick any symptoms you've noticed. Some changes are normal, but others may need medical attention. When in doubt, always consult your doctor.
              </p>
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:16 }}>
            {SYMPTOMS.map(sym => {
              const checked = reported.has(sym)
              return (
                <div key={sym} className="card" style={{ padding:12, cursor:'pointer', display:'flex', alignItems:'center', gap:12, borderColor: checked ? 'rgba(251,191,36,0.25)' : undefined, background: checked ? 'rgba(251,191,36,0.05)' : undefined }}
                  onClick={() => toggleSym(sym)}>
                  {checked ? <CheckCircle2 size={16} color="#fbbf24" style={{ flexShrink:0 }} /> : <Circle size={16} color="rgba(245,232,236,0.2)" style={{ flexShrink:0 }} />}
                  <span style={{ fontSize:'0.83rem', color: checked ? '#fde68a' : 'rgba(245,232,236,0.65)' }}>{sym}</span>
                </div>
              )
            })}
          </div>

          <button className="btn btn-primary w-full mb-4" onClick={getAdvice} disabled={loading}
            style={{ padding:12, justifyContent:'center' }}>
            {loading ? <><div className="spinner" /> Getting guidance…</> : '🤖 Get AI Guidance'}
          </button>

          {advice && (
            <div className="card-rose" style={{ padding:18, borderColor:'rgba(240,9,62,0.15)' }}>
              <div style={{ fontWeight:600, color:'#ff97b0', marginBottom:10, display:'flex', alignItems:'center', gap:7 }}>
                <Ribbon size={14} /> AI Health Guidance
              </div>
              <p style={{ color:'rgba(245,232,236,0.75)', fontSize:'0.83rem', lineHeight:1.7, whiteSpace:'pre-wrap' }}>{advice}</p>
              <p style={{ color:'var(--dim)', fontSize:'0.7rem', marginTop:10, paddingTop:10, borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                ⚠️ Not a substitute for professional medical evaluation.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── REMINDERS ── */}
      {tab === 'reminders' && (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <div className="card" style={{ padding:18 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
              <Bell size={16} color="#ff97b0" />
              <span style={{ fontWeight:600, color:'var(--text)', fontSize:'0.9rem' }}>Monthly Self-Exam Reminder</span>
            </div>
            <label style={{ fontSize:'0.72rem', color:'var(--dim)', display:'block', marginBottom:6 }}>Last exam date:</label>
            <input className="input" type="date" value={lastExam} onChange={e => setLast(e.target.value)} style={{ marginBottom:12 }} />
            {lastExam && (
              <div className="card-rose" style={{ padding:12, borderColor:'rgba(240,9,62,0.12)' }}>
                <p style={{ color:'var(--muted)', fontSize:'0.83rem' }}>
                  Next recommended exam:{' '}
                  <span style={{ color:'#ff97b0', fontWeight:600 }}>{nextExamDate()}</span>
                </p>
              </div>
            )}
          </div>

          <div className="card" style={{ padding:16 }}>
            <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.85rem', marginBottom:12 }}>Screening Guidelines</div>
            {GUIDELINES.map(({ age, rec }) => (
              <div key={age} style={{ display:'flex', alignItems:'flex-start', gap:10, marginBottom:10 }}>
                <span style={{ fontSize:'0.7rem', background:'rgba(240,9,62,0.2)', color:'#ff97b0', padding:'2px 8px', borderRadius:6, fontWeight:600, flexShrink:0, marginTop:1 }}>{age}</span>
                <p style={{ color:'var(--muted)', fontSize:'0.78rem', lineHeight:1.55 }}>{rec}</p>
              </div>
            ))}
          </div>

          {/* Emergency signs collapsible */}
          <div className="card" style={{ borderColor:'rgba(240,9,62,0.15)', overflow:'hidden' }}>
            <button onClick={() => setExp(e => !e)}
              style={{ width:'100%', padding:'14px 16px', display:'flex', justifyContent:'space-between', alignItems:'center', background:'none', border:'none', cursor:'pointer' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <AlertCircle size={14} color="#f87171" />
                <span style={{ fontWeight:600, color:'#f87171', fontSize:'0.83rem' }}>Warning Signs — See a Doctor Promptly</span>
              </div>
              {expanded ? <ChevronUp size={14} color="rgba(245,232,236,0.4)" /> : <ChevronDown size={14} color="rgba(245,232,236,0.4)" />}
            </button>
            {expanded && (
              <div style={{ padding:'0 16px 16px' }}>
                {SYMPTOMS.map(s => (
                  <div key={s} style={{ display:'flex', alignItems:'flex-start', gap:7, marginBottom:7 }}>
                    <span style={{ color:'#f87171', fontSize:'0.75rem', flexShrink:0 }}>⚠</span>
                    <p style={{ color:'var(--muted)', fontSize:'0.78rem' }}>{s}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
