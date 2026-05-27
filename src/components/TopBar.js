import React from 'react'
import { Heart, Menu, Bell } from 'lucide-react'

export default function TopBar({ onMenuClick }) {
  return (
    <div className="topbar">
      <button onClick={onMenuClick} style={{ background:'none',border:'none',color:'rgba(245,232,236,0.6)',cursor:'pointer',display:'flex' }}>
        <Menu size={20} />
      </button>
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <Heart size={18} color="#f0093e" fill="#f0093e" />
        <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'1.2rem', color:'#f5e8ec' }}>HerCare</span>
      </div>
      <button style={{ background:'none',border:'none',color:'rgba(245,232,236,0.6)',cursor:'pointer',display:'flex',position:'relative' }}>
        <Bell size={18} />
        <span style={{ position:'absolute',top:-2,right:-2,width:7,height:7,background:'#f0093e',borderRadius:'50%' }} />
      </button>
    </div>
  )
}
