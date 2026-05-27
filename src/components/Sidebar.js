import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'
import { supabase } from '../supabaseClient'
import {
  LayoutDashboard, MessageCircleHeart, CalendarHeart, Droplets,
  Brain, Apple, Ribbon, Baby, LogOut, Heart, X
} from 'lucide-react'

const NAV = [
  { to: '/dashboard',     icon: LayoutDashboard,    label: 'Dashboard' },
  { to: '/chat',          icon: MessageCircleHeart,  label: 'AI Companion' },
  { to: '/cycle',         icon: CalendarHeart,        label: 'Cycle Tracker' },
  { to: '/anemia',        icon: Droplets,             label: 'Anemia Check' },
  { to: '/mental-health', icon: Brain,                label: 'Mental Health' },
  { to: '/nutrition',     icon: Apple,                label: 'Nutrition' },
  { to: '/breast-health', icon: Ribbon,               label: 'Breast Health' },
  { to: '/pregnancy',     icon: Baby,                 label: 'Pregnancy Care' },
]

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const name = user?.user_metadata?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there'

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Heart size={18} color="#fff" fill="#fff" />
        </div>
        <div>
          <div className="sidebar-logo-text">HerCare</div>
          <div className="sidebar-logo-sub">AI Health Companion</div>
        </div>
        <button onClick={onClose} style={{ marginLeft:'auto', background:'none', border:'none', color:'rgba(245,232,236,0.3)', cursor:'pointer', display:'flex' }} className="mobile-close">
          <X size={18} />
        </button>
      </div>

      {/* Greeting */}
      <div className="sidebar-greeting">
        <div className="sidebar-greeting-sub">Welcome back,</div>
        <div className="sidebar-greeting-name" style={{ textTransform:'capitalize' }}>{name} 🌸</div>
      </div>

      {/* Nav */}
      <div className="sidebar-section">Health Modules</div>
      <nav className="sidebar-nav">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} onClick={onClose}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Icon size={15} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Sign out */}
      <div className="sidebar-footer">
        <button className="nav-item" onClick={handleSignOut} style={{ color:'rgba(245,232,236,0.35)' }}>
          <LogOut size={15} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
