import React, { useState, useRef, useEffect } from 'react'
import { askGroq } from '../groqClient'
import { Send, Heart, RefreshCw, MessageCircleHeart } from 'lucide-react'

const SUGGESTIONS = [
  'What are signs of iron deficiency?',
  'How do I track PCOS symptoms?',
  'What helps with hormonal balance?',
  'I\'ve been feeling very anxious',
  'Foods to eat during my period?',
  'How can I improve my sleep?',
]

function TypingDots() {
  return (
    <div className="typing">
      <span /><span /><span />
    </div>
  )
}

export default function Chatbot() {
  const [messages, setMessages] = useState([{
    role: 'assistant',
    content: "Hello! I'm HerCare AI, your personal women's health companion 💗\n\nI can help with questions about menstrual health, PCOS, anemia, pregnancy, mental wellness, nutrition, and more. Everything you share is private.\n\nHow can I support your health journey today?"
  }])
  const [input, setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const [streaming, setStreaming] = useState('')
  const bottomRef = useRef(null)
  const textRef   = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }) }, [messages, streaming])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')
    const next = [...messages, { role:'user', content:msg }]
    setMessages(next)
    setLoading(true)
    setStreaming('')

    let acc = ''
    const { content } = await askGroq(
      next.map(m => ({ role:m.role, content:m.content })),
      (chunk, full) => { acc = full; setStreaming(full) }
    )
    setStreaming('')
    setMessages(prev => [...prev, { role:'assistant', content: content || acc }])
    setLoading(false)
    textRef.current?.focus()
  }

  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }

  const fmt = (txt) => txt.split('\n').map((l, i) => <span key={i}>{l}{i < txt.split('\n').length - 1 && <br />}</span>)

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'calc(100vh - 52px)', maxWidth:720, margin:'0 auto', padding:'1rem', gap:12 }}>
      {/* Header */}
      <div className="flex items-center justify-between" style={{ flexShrink:0 }}>
        <div className="flex items-center gap-3">
          <div style={{ width:40, height:40, borderRadius:14, background:'rgba(240,9,62,0.2)', border:'1px solid rgba(240,9,62,0.2)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <MessageCircleHeart size={18} color="#ff97b0" />
          </div>
          <div>
            <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.9rem' }}>HerCare AI</div>
            <div style={{ display:'flex', alignItems:'center', gap:5 }}>
              <span style={{ width:6, height:6, background:'#34d399', borderRadius:'50%', animation:'blink 2s infinite' }} />
              <span style={{ color:'rgba(52,211,153,0.7)', fontSize:'0.7rem' }}>Online</span>
            </div>
          </div>
        </div>
        <button onClick={() => setMessages([{ role:'assistant', content:"Chat cleared! I'm here whenever you need me 💗 What can I help you with?" }])}
          style={{ background:'none', border:'none', color:'var(--dim)', cursor:'pointer', display:'flex', padding:6, borderRadius:8 }}>
          <RefreshCw size={15} />
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:'auto', display:'flex', flexDirection:'column', gap:14, paddingRight:4 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display:'flex', justifyContent: m.role==='user' ? 'flex-end' : 'flex-start', gap:10, alignItems:'flex-start' }}>
            {m.role === 'assistant' && (
              <div style={{ width:30, height:30, borderRadius:10, background:'rgba(240,9,62,0.15)', border:'1px solid rgba(240,9,62,0.12)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:2 }}>
                <Heart size={13} color="#f0093e" fill="#f0093e" />
              </div>
            )}
            <div className={m.role === 'user' ? 'bubble-user' : 'bubble-ai'}>{fmt(m.content)}</div>
          </div>
        ))}

        {/* Streaming / typing */}
        {loading && (
          <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
            <div style={{ width:30, height:30, borderRadius:10, background:'rgba(240,9,62,0.15)', border:'1px solid rgba(240,9,62,0.12)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:2 }}>
              <Heart size={13} color="#f0093e" fill="#f0093e" />
            </div>
            <div className="bubble-ai">
              {streaming
                ? <>{fmt(streaming)}<span style={{ display:'inline-block', width:2, height:14, background:'rgba(255,151,176,0.7)', marginLeft:2, animation:'blink 0.8s infinite', borderRadius:1, verticalAlign:'text-bottom' }}/></>
                : <TypingDots />}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && !loading && (
        <div style={{ flexShrink:0 }}>
          <p style={{ color:'var(--dim)', fontSize:'0.72rem', marginBottom:6 }}>Try asking:</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            {SUGGESTIONS.slice(0, 4).map(s => (
              <button key={s} onClick={() => send(s)} className="tag">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input bar */}
      <div className="card" style={{ display:'flex', alignItems:'flex-end', gap:8, padding:6, flexShrink:0, borderColor:'rgba(255,97,176,0.1)' }}>
        <textarea ref={textRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKey}
          placeholder="Ask anything about your health…" rows={1}
          style={{ flex:1, background:'transparent', border:'none', outline:'none', resize:'none', color:'rgba(245,232,236,0.85)', fontSize:'0.875rem', lineHeight:1.55, padding:'8px 12px', fontFamily:'var(--font-body)', maxHeight:110, overflowY:'auto' }}
          onInput={e => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px' }}
        />
        <button onClick={() => send()} disabled={!input.trim() || loading}
          style={{ width:38, height:38, borderRadius:10, background:'#f0093e', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginBottom:2, opacity: (!input.trim() || loading) ? 0.35 : 1, transition:'opacity 0.2s' }}>
          <Send size={15} color="#fff" />
        </button>
      </div>

      <p style={{ textAlign:'center', color:'var(--dim)', fontSize:'0.68rem', flexShrink:0 }}>
        AI guidance is not a substitute for professional medical advice
      </p>
    </div>
  )
}
