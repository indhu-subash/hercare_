import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ─── Auth Helpers ─────────────────────────────────────────────
export const signUp = async (email, password, fullName) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  })
  return { data, error }
}

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  return { data, error }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// ─── Cycle Logs ───────────────────────────────────────────────
export const saveCycleLog = async (userId, date, type, notes = '') => {
  const { data, error } = await supabase
    .from('cycle_logs')
    .upsert({ user_id: userId, date, type, notes }, { onConflict: 'user_id,date' })
    .select()
  return { data, error }
}

export const getCycleLogs = async (userId, months = 3) => {
  const from = new Date()
  from.setMonth(from.getMonth() - months)
  const { data, error } = await supabase
    .from('cycle_logs')
    .select('*')
    .eq('user_id', userId)
    .gte('date', from.toISOString().split('T')[0])
    .order('date', { ascending: false })
  return { data, error }
}

// ─── Mood Logs ────────────────────────────────────────────────
export const saveMoodLog = async (userId, moodScore, feelings = [], notes = '') => {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('mood_logs')
    .upsert({ user_id: userId, date: today, mood_score: moodScore, feelings, notes }, { onConflict: 'user_id,date' })
    .select()
  return { data, error }
}

export const getMoodLogs = async (userId, days = 7) => {
  const from = new Date()
  from.setDate(from.getDate() - days)
  const { data, error } = await supabase
    .from('mood_logs')
    .select('*')
    .eq('user_id', userId)
    .gte('date', from.toISOString().split('T')[0])
    .order('date', { ascending: true })
  return { data, error }
}

// ─── Health Profile ───────────────────────────────────────────
export const saveHealthProfile = async (userId, profile) => {
  const { data, error } = await supabase
    .from('health_profiles')
    .upsert({ user_id: userId, ...profile, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
    .select()
  return { data, error }
}

export const getHealthProfile = async (userId) => {
  const { data, error } = await supabase
    .from('health_profiles')
    .select('*')
    .eq('user_id', userId)
    .single()
  return { data, error }
}

// ─── Symptom Logs ─────────────────────────────────────────────
export const saveSymptomLog = async (userId, category, symptoms, aiAssessment = '') => {
  const { data, error } = await supabase
    .from('symptom_logs')
    .insert({
      user_id: userId,
      date: new Date().toISOString().split('T')[0],
      category,
      symptoms,
      ai_assessment: aiAssessment
    })
    .select()
  return { data, error }
}
