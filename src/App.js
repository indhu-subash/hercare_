import React, { createContext, useContext, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

import { supabase } from './supabaseClient'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Chatbot from './pages/Chatbot'
import CycleTracker from './pages/CycleTracker'
import AnemiaDetector from './pages/AnemiaDetector'
import MentalHealth from './pages/MentalHealth'
import NutritionPlanner from './pages/NutritionPlanner'
import BreastHealth from './pages/BreastHealth'
import PregnancyCare from './pages/PregnancyCare'
import LandingPage from './pages/LandingPage'

// ─── Auth Context ─────────────────────────────────────────────
export const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>
}

// ─── Protected Layout ─────────────────────────────────────────
function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <>
      <div className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />
      <div className="app-shell">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="main-content">
          <TopBar onMenuClick={() => setSidebarOpen(true)} />
          {children}
        </div>
      </div>
    </>
  )
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div className="spinner" style={{ width: 36, height: 36 }} />
      <p style={{ color: 'rgba(245,232,236,0.35)', fontSize: '0.85rem' }}>Loading HerCare…</p>
    </div>
  )
  return user ? <AppLayout>{children}</AppLayout> : <Navigate to="/login" replace />
}

// ─── App Routes ───────────────────────────────────────────────
function AppRoutes() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/dashboard"    element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/chat"         element={<ProtectedRoute><Chatbot /></ProtectedRoute>} />
      <Route path="/cycle"        element={<ProtectedRoute><CycleTracker /></ProtectedRoute>} />
      <Route path="/anemia"       element={<ProtectedRoute><AnemiaDetector /></ProtectedRoute>} />
      <Route path="/mental-health"element={<ProtectedRoute><MentalHealth /></ProtectedRoute>} />
      <Route path="/nutrition"    element={<ProtectedRoute><NutritionPlanner /></ProtectedRoute>} />
      <Route path="/breast-health"element={<ProtectedRoute><BreastHealth /></ProtectedRoute>} />
      <Route path="/pregnancy"    element={<ProtectedRoute><PregnancyCare /></ProtectedRoute>} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <>
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
          <AppRoutes />
        </>
      </BrowserRouter>
    </AuthProvider>
  )
}
