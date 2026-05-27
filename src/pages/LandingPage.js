import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, Sparkles, Shield, ArrowRight, Check,
  Droplets, CalendarHeart, Baby, Ribbon, Brain, Apple } from 'lucide-react'

const FEATURES = [
  { icon:Droplets,     title:'Anemia Detector',      desc:'AI risk assessment + iron-rich diet plans',         ic:'#f87171', bg:'rgba(239,68,68,0.15)' },
  { icon:CalendarHeart,title:'Cycle & PCOS Tracker',  desc:'Period prediction, ovulation & PCOS risk alerts',   ic:'#f472b6', bg:'rgba(236,72,153,0.15)' },
  { icon:Baby,         title:'Pregnancy Care',        desc:'Week-by-week guidance, nutrition & emergency alerts',ic:'#a78bfa', bg:'rgba(139,92,246,0.15)' },
  { icon:Ribbon,       title:'Breast Health',         desc:'Self-exam tutorials, symptom tracking & reminders', ic:'#ff97b0', bg:'rgba(240,9,62,0.15)' },
  { icon:Brain,        title:'Mental Wellness',       desc:'Mood tracking, stress assessment & meditation',     ic:'#818cf8', bg:'rgba(99,102,241,0.15)' },
  { icon:Apple,        title:'Smart Nutrition',       desc:'Cycle-synced meal plans, iron, calcium & vitamins', ic:'#34d399', bg:'rgba(16,185,129,0.15)' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div style={{ position:'relative', zIndex:1, minHeight:'100vh' }}>
      {/* Nav */}
      <nav style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 40px', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#f0093e,#a80033)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Heart size={18} color="#fff" fill="#fff" />
          </div>
          <span className="font-display" style={{ fontSize:'1.5rem', color:'var(--text)' }}>HerCare</span>
        </div>
        <div style={{ display:'flex', gap:10 }}>
          <button className="btn btn-ghost" onClick={() => navigate('/login')} style={{ fontSize:'0.82rem', padding:'8px 18px' }}>Sign In</button>
          <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ fontSize:'0.82rem', padding:'8px 18px' }}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth:900, margin:'0 auto', padding:'80px 40px 60px', textAlign:'center' }}>
        <div className="slide-up" style={{ display:'inline-flex', alignItems:'center', gap:7, padding:'5px 14px', borderRadius:99, background:'rgba(255,240,245,0.05)', border:'1px solid rgba(255,151,176,0.15)', marginBottom:28, fontSize:'0.75rem', color:'rgba(255,151,176,0.8)' }}>
          <Sparkles size={12} /> AI-Powered Women's Health Platform
        </div>

        <h1 className="font-display slide-up-2" style={{ fontSize:'clamp(3rem,8vw,5.5rem)', color:'var(--text)', lineHeight:0.9, marginBottom:20 }}>
          Your Health,<br /><span className="gradient-text">Her Way</span>
        </h1>

        <p className="slide-up-3" style={{ color:'var(--muted)', fontSize:'1.05rem', maxWidth:560, margin:'0 auto 36px', lineHeight:1.65 }}>
          One compassionate platform for anemia detection, cycle tracking, pregnancy care, mental wellness, and more — powered by AI that understands women's health.
        </p>

        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap', marginBottom:56 }}>
          <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ fontSize:'0.95rem', padding:'13px 28px' }}>
            Start Your Journey <ArrowRight size={15} />
          </button>
          <button className="btn btn-ghost" onClick={() => navigate('/login')} style={{ fontSize:'0.95rem', padding:'13px 28px' }}>
            <Heart size={14} color="#f0093e" /> Sign In
          </button>
        </div>

        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, maxWidth:520, margin:'0 auto 64px' }}>
          {[['7+','Modules'],['AI','Analysis'],['24/7','Support'],['100%','Private']].map(([v,l]) => (
            <div key={l} className="card" style={{ padding:'12px 8px', textAlign:'center' }}>
              <div className="font-display gradient-text" style={{ fontSize:'1.8rem' }}>{v}</div>
              <div style={{ color:'var(--dim)', fontSize:'0.7rem' }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <h2 className="font-display" style={{ fontSize:'2.2rem', color:'var(--text)', marginBottom:8 }}>Everything She Needs</h2>
        <p style={{ color:'var(--muted)', fontSize:'0.85rem', marginBottom:28 }}>Seven specialised health modules, one unified experience</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))', gap:12, textAlign:'left', marginBottom:48 }}>
          {FEATURES.map(({ icon:Icon, title, desc, ic, bg }) => (
            <div key={title} className="card" style={{ padding:18 }}>
              <div style={{ width:38, height:38, borderRadius:10, background:bg, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:12 }}>
                <Icon size={17} color={ic} />
              </div>
              <div style={{ fontWeight:600, fontSize:'0.88rem', color:'var(--text)', marginBottom:5 }}>{title}</div>
              <p style={{ color:'var(--dim)', fontSize:'0.78rem', lineHeight:1.55 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* Privacy CTA */}
        <div className="card" style={{ padding:'2.5rem', textAlign:'center', background:'rgba(240,9,62,0.03)', borderColor:'rgba(240,9,62,0.1)' }}>
          <Shield size={28} color="#ff97b0" style={{ margin:'0 auto 12px' }} />
          <h3 className="font-display" style={{ fontSize:'1.9rem', color:'var(--text)', marginBottom:8 }}>Private, Secure, Yours</h3>
          <p style={{ color:'var(--muted)', fontSize:'0.85rem', maxWidth:440, margin:'0 auto 20px', lineHeight:1.6 }}>
            Your health data is encrypted and never shared. HerCare is built with your privacy first.
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:16, marginBottom:24 }}>
            {['Encrypted','HIPAA-aligned','No data selling','Delete anytime'].map(t => (
              <div key={t} style={{ display:'flex', alignItems:'center', gap:5, color:'var(--muted)', fontSize:'0.8rem' }}>
                <Check size={12} color="#34d399" /> {t}
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>
            Join HerCare — It's Free
          </button>
        </div>
      </section>

      <footer style={{ borderTop:'1px solid rgba(255,255,255,0.04)', padding:'20px', textAlign:'center', color:'rgba(245,232,236,0.15)', fontSize:'0.72rem' }}>
        © 2025 HerCare. Made with ♥ for women's health worldwide.
      </footer>
    </div>
  )
}
