import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../App'
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts'
import {
  CalendarHeart, Droplets, Brain, Apple, Ribbon,
  MessageCircleHeart, TrendingUp, Activity, Sparkles, ArrowRight
} from 'lucide-react'

const MOOD_WEEK = [
  { day:'Mon',mood:5 },{ day:'Tue',mood:7 },{ day:'Wed',mood:6 },
  { day:'Thu',mood:8 },{ day:'Fri',mood:7 },{ day:'Sat',mood:9 },{ day:'Sun',mood:8 },
]

const TIPS = [
  { icon:'🩸', tip:'Eat iron-rich foods like spinach, lentils, and fortified cereals daily.' },
  { icon:'💧', tip:'Aim for 8 glasses of water per day — hydration is key for hormonal balance.' },
  { icon:'🧘‍♀️', tip:'Even 10 minutes of mindfulness can significantly reduce stress hormones.' },
  { icon:'🌙', tip:'Quality sleep (7–9 hrs) is essential for healthy hormone regulation.' },
  { icon:'🥦', tip:'Cruciferous vegetables help detoxify excess estrogen naturally.' },
]

const MODULES = [
  { path:'/chat',          icon:MessageCircleHeart, label:'AI Companion',  desc:'Ask your health question', color:'rgba(240,9,62,0.18)',  ic:'#ff97b0' },
  { path:'/cycle',         icon:CalendarHeart,       label:'Cycle Tracker', desc:'Log today\'s data',         color:'rgba(236,72,153,0.18)', ic:'#f472b6' },
  { path:'/anemia',        icon:Droplets,            label:'Anemia Check',  desc:'Assess your risk',          color:'rgba(239,68,68,0.18)', ic:'#f87171' },
  { path:'/mental-health', icon:Brain,               label:'Mood Log',      desc:'Track how you feel',        color:'rgba(99,102,241,0.18)',ic:'#818cf8' },
  { path:'/nutrition',     icon:Apple,               label:'Nutrition',     desc:'View meal plan',            color:'rgba(16,185,129,0.18)',ic:'#34d399' },
  { path:'/breast-health', icon:Ribbon,              label:'Breast Health', desc:'Monthly reminder ⚡',       color:'rgba(240,9,62,0.18)', ic:'#ff97b0', urgent:true },
]

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [greeting, setGreeting] = useState('Good day')
  const [tipIdx, setTipIdx]     = useState(0)

  const name = user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there'
  const today = new Date().toLocaleDateString('en-US',{ weekday:'long', month:'long', day:'numeric' })

  useEffect(() => {
    const h = new Date().getHours()
    setGreeting(h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening')
  }, [])

  useEffect(() => {
    const t = setInterval(() => setTipIdx(i => (i + 1) % TIPS.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="page slide-up">
      {/* Header */}
      <div className="flex justify-between items-center mb-5" style={{ flexWrap:'wrap', gap:12 }}>
        <div>
          <p style={{ color:'var(--dim)', fontSize:'0.78rem', marginBottom:4 }}>{today}</p>
          <h1 className="page-title">
            {greeting}, <span className="gradient-text" style={{ textTransform:'capitalize' }}>{name}</span> 🌸
          </h1>
          <p style={{ color:'var(--muted)', fontSize:'0.82rem', marginTop:4 }}>Here's your health overview</p>
        </div>
        <div className="card" style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 14px', borderRadius:99 }}>
          <Activity size={13} color="#34d399" />
          <span style={{ color:'rgba(245,232,236,0.5)', fontSize:'0.75rem' }}>Tracking Active</span>
        </div>
      </div>

      {/* AI Chat CTA */}
      <div className="card-rose slide-up-2 mb-4"
        style={{ padding:'14px 18px', cursor:'pointer', borderColor:'rgba(240,9,62,0.15)' }}
        onClick={() => navigate('/chat')}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
          <Sparkles size={15} color="#ff97b0" />
          <span style={{ fontWeight:600, fontSize:'0.88rem', color:'var(--text)' }}>Ask HerCare AI</span>
        </div>
        <p style={{ color:'var(--muted)', fontSize:'0.8rem' }}>Have a health question? Our AI is here 24/7 for you.</p>
        <div style={{ display:'flex', alignItems:'center', gap:4, marginTop:8, color:'#f0093e', fontSize:'0.75rem', fontWeight:600 }}>
          Chat now <ArrowRight size={12} />
        </div>
      </div>

      {/* Status cards row */}
      <div className="slide-up-3" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:12, marginBottom:16 }}>
        {/* Cycle */}
        <div className="card" style={{ padding:16 }}>
          <div className="flex justify-between items-center mb-3">
            <CalendarHeart size={16} color="#f472b6" />
            <span style={{ color:'var(--dim)', fontSize:'0.7rem' }}>Cycle</span>
          </div>
          <div className="font-display" style={{ fontSize:'1.8rem', color:'var(--text)', lineHeight:1 }}>Day 14</div>
          <div style={{ color:'var(--muted)', fontSize:'0.75rem', margin:'4px 0 10px' }}>Ovulation window</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width:'50%', background:'linear-gradient(90deg,#ec4899,#f0093e)' }} />
          </div>
          <div className="flex justify-between" style={{ color:'var(--dim)', fontSize:'0.65rem', marginTop:4 }}>
            <span>Day 1</span><span>Day 28</span>
          </div>
        </div>

        {/* Mood */}
        <div className="card" style={{ padding:16 }}>
          <div className="flex justify-between items-center mb-2">
            <Brain size={16} color="#818cf8" />
            <span style={{ color:'var(--dim)', fontSize:'0.7rem' }}>Mood (7d)</span>
          </div>
          <div className="font-display" style={{ fontSize:'1.8rem', color:'var(--text)', lineHeight:1 }}>8/10</div>
          <div style={{ display:'flex', alignItems:'center', gap:4, color:'#34d399', fontSize:'0.75rem', margin:'4px 0 8px' }}>
            <TrendingUp size={11} /> Improving
          </div>
          <ResponsiveContainer width="100%" height={42}>
            <AreaChart data={MOOD_WEEK}>
              <Area type="monotone" dataKey="mood" stroke="#818cf8" fill="rgba(129,140,248,0.12)" strokeWidth={1.5} dot={false} />
              <Tooltip contentStyle={{ background:'#1a0a0f', border:'1px solid rgba(255,255,255,0.08)', borderRadius:8, fontSize:11 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Nutrients */}
        <div className="card" style={{ padding:16 }}>
          <div className="flex justify-between items-center mb-3">
            <Apple size={16} color="#34d399" />
            <span style={{ color:'var(--dim)', fontSize:'0.7rem' }}>Nutrients</span>
          </div>
          {[
            { label:'Iron',      pct:65, color:'#f87171' },
            { label:'Calcium',   pct:80, color:'#60a5fa' },
            { label:'Vitamin D', pct:45, color:'#fbbf24' },
          ].map(({ label, pct, color }) => (
            <div key={label} style={{ marginBottom:8 }}>
              <div className="flex justify-between text-xs" style={{ color:'var(--muted)', marginBottom:3 }}>
                <span>{label}</span><span>{pct}%</span>
              </div>
              <div className="progress-track" style={{ height:4 }}>
                <div className="progress-fill" style={{ width:`${pct}%`, background:color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Health tip */}
      <div className="card-rose mb-5" style={{ padding:'12px 16px', display:'flex', alignItems:'flex-start', gap:14, borderColor:'rgba(251,191,36,0.12)' }}>
        <span style={{ fontSize:'1.4rem', lineHeight:1.2 }}>{TIPS[tipIdx].icon}</span>
        <div>
          <div style={{ fontSize:'0.68rem', color:'rgba(251,191,36,0.7)', marginBottom:3, fontWeight:600, letterSpacing:'0.05em', textTransform:'uppercase' }}>Daily Health Tip</div>
          <p style={{ color:'var(--muted)', fontSize:'0.82rem', lineHeight:1.55 }}>{TIPS[tipIdx].tip}</p>
        </div>
      </div>

      {/* Module grid */}
      <div className="section-label">Health Modules</div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(165px,1fr))', gap:10 }}>
        {MODULES.map(({ path, icon:Icon, label, desc, color, ic, urgent }) => (
          <div key={path} className="card" style={{ padding:14, cursor:'pointer', position:'relative' }}
            onClick={() => navigate(path)}>
            {urgent && <span style={{ position:'absolute', top:10, right:10, width:7, height:7, background:'#fbbf24', borderRadius:'50%', animation:'blink 1.5s infinite' }} />}
            <div style={{ width:36, height:36, borderRadius:10, background:color, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:10 }}>
              <Icon size={16} color={ic} />
            </div>
            <div style={{ fontWeight:600, fontSize:'0.82rem', color:'var(--text)', marginBottom:3 }}>{label}</div>
            <div style={{ color:'var(--dim)', fontSize:'0.72rem' }}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
