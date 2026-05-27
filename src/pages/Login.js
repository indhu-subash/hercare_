import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signIn, signUp } from '../supabaseClient'
import { Heart, Eye, EyeOff, ArrowLeft } from 'lucide-react'

export default function Login() {
  const [mode, setMode]       = useState('signin')
  const [form, setForm]       = useState({ email: '', password: '', fullName: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')
  const [showPass, setShowPass] = useState(false)
  const navigate = useNavigate()

  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }))

  const handle = async (e) => {
    e.preventDefault()
    setLoading(true); setError(''); setSuccess('')
    if (mode === 'signup') {
      const { error } = await signUp(form.email, form.password, form.fullName)
      if (error) setError(error.message)
      else setSuccess('✅ Check your email to confirm, then sign in!')
    } else {
      const { error } = await signIn(form.email, form.password)
      if (error) setError(error.message)
      else navigate('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem', position:'relative', zIndex:1 }}>
      <div style={{ width:'100%', maxWidth:420 }}>
        <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:6, color:'rgba(245,232,236,0.4)', fontSize:'0.82rem', textDecoration:'none', marginBottom:28 }}>
          <ArrowLeft size={14} /> Back to home
        </Link>

        {/* Card */}
        <div className="card" style={{ padding:'2rem', borderColor:'rgba(240,9,62,0.12)' }}>
          {/* Logo */}
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width:40, height:40, borderRadius:12, background:'linear-gradient(135deg,#f0093e,#a80033)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Heart size={20} color="#fff" fill="#fff" />
            </div>
            <div>
              <div className="font-display" style={{ fontSize:'1.5rem', color:'var(--text)' }}>HerCare</div>
              <div style={{ fontSize:'0.68rem', color:'var(--dim)' }}>AI Women's Health Companion</div>
            </div>
          </div>

          <h2 className="font-display" style={{ fontSize:'1.9rem', color:'var(--text)', marginBottom:6 }}>
            {mode === 'signin' ? 'Welcome back' : 'Join HerCare'}
          </h2>
          <p style={{ color:'var(--muted)', fontSize:'0.82rem', marginBottom:'1.5rem' }}>
            {mode === 'signin' ? 'Sign in to your health dashboard' : 'Your health journey starts here'}
          </p>

          <form onSubmit={handle} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {mode === 'signup' && (
              <div>
                <label style={{ fontSize:'0.72rem', color:'var(--dim)', display:'block', marginBottom:5 }}>Full Name</label>
                <input className="input" type="text" value={form.fullName} onChange={set('fullName')} placeholder="Your name" required />
              </div>
            )}
            <div>
              <label style={{ fontSize:'0.72rem', color:'var(--dim)', display:'block', marginBottom:5 }}>Email</label>
              <input className="input" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required />
            </div>
            <div>
              <label style={{ fontSize:'0.72rem', color:'var(--dim)', display:'block', marginBottom:5 }}>Password</label>
              <div style={{ position:'relative' }}>
                <input className="input" type={showPass ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="••••••••" required minLength={6} style={{ paddingRight:40 }} />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--dim)', cursor:'pointer', display:'flex' }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error   && <div style={{ background:'rgba(240,9,62,0.1)', border:'1px solid rgba(240,9,62,0.2)', borderRadius:10, padding:'10px 14px', color:'#ff97b0', fontSize:'0.82rem' }}>{error}</div>}
            {success && <div style={{ background:'rgba(52,211,153,0.08)', border:'1px solid rgba(52,211,153,0.2)', borderRadius:10, padding:'10px 14px', color:'#34d399', fontSize:'0.82rem' }}>{success}</div>}

            <button className="btn btn-primary" type="submit" disabled={loading} style={{ marginTop:4, padding:'12px 22px', fontSize:'0.9rem' }}>
              {loading && <div className="spinner" />}
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign:'center', color:'var(--dim)', fontSize:'0.8rem', marginTop:'1.2rem' }}>
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setSuccess('') }}
              style={{ background:'none', border:'none', color:'#ff97b0', cursor:'pointer', fontSize:'0.8rem' }}>
              {mode === 'signin' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>

        <p style={{ textAlign:'center', color:'rgba(245,232,236,0.15)', fontSize:'0.7rem', marginTop:16 }}>
          Privacy-first. Your health data is yours alone.
        </p>
      </div>
    </div>
  )
}
