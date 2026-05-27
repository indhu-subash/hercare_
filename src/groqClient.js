const GROQ_API_KEY = process.env.REACT_APP_GROQ_API_KEY || ''
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

console.log('GROQ Key loaded:', GROQ_API_KEY ? 'YES ✅' : 'MISSING ❌')

const HERCARE_SYSTEM_PROMPT = `You are HerCare AI, a compassionate and knowledgeable women's health assistant. You specialize in:
- Menstrual health, PCOS, and hormonal issues
- Pregnancy care and guidance
- Anemia detection and iron-rich nutrition
- Breast health awareness
- Mental health and emotional support for women
- Personalized nutrition planning

Guidelines:
- Be warm, empathetic, and non-judgmental
- Provide evidence-based health information
- Always recommend consulting a doctor for serious symptoms
- Use simple, clear language
- For emergencies, always direct to emergency services
- Keep responses concise but comprehensive (2-4 paragraphs)
- You are NOT a replacement for professional medical advice`

export const askGroq = async (messages, onChunk = null) => {
  if (!GROQ_API_KEY) {
    return {
      content: '⚠️ Groq API key missing. Add REACT_APP_GROQ_API_KEY to your .env file and restart npm.',
      error: true,
    }
  }

  // Remove empty messages and fix invalid roles
  const cleanMessages = messages
    .filter(m => m && m.content && String(m.content).trim() !== '')
    .map(m => ({
      role: ['user', 'assistant'].includes(m.role) ? m.role : 'user',
      content: String(m.content).trim(),
    }))

  console.log('Sending to Groq:', cleanMessages.length, 'messages')

  try {
    const res = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: HERCARE_SYSTEM_PROMPT },
          ...cleanMessages,
        ],
        max_tokens: 1024,
        temperature: 0.7,
        stream: false,
      }),
    })

    if (!res.ok) {
      const errBody = await res.text()
      console.error('Groq rejected request:', res.status, errBody)
      throw new Error(`Groq ${res.status}: ${errBody}`)
    }

    const json = await res.json()
    const content = json.choices?.[0]?.message?.content || ''

    console.log('Groq replied ✅')

    // Still call onChunk so Chatbot.js works unchanged
    if (onChunk && content) onChunk(content, content)

    return { content }
  } catch (err) {
    console.error('Groq error:', err)
    return {
      content: '❌ Could not reach AI. Check your API key and internet connection.',
      error: true,
    }
  }
}

export const analyzeSymptoms = (symptoms, context) =>
  askGroq([{ role: 'user', content: `A woman reports: ${symptoms.join(', ')}. Context: ${context}. Give possible causes, self-care steps, urgency level, and lifestyle tips.` }])

export const analyzePCOSRisk = (answers) =>
  askGroq([{ role: 'user', content: `PCOS risk assessment based on: ${JSON.stringify(answers, null, 2)}. Give risk level (low/moderate/high), explanation, symptoms to watch, lifestyle tips, and when to see a gynecologist.` }])

export const analyzeAnemiaRisk = (answers) =>
  askGroq([{ role: 'user', content: `Anemia risk assessment: ${JSON.stringify(answers, null, 2)}. Give risk level, explanation, top iron-rich foods, lifestyle tips, and warning signs needing medical attention.` }])

export const getMoodInsight = (moodData) =>
  askGroq([{ role: 'user', content: `Mood log: ${moodData.mood}/10, feelings: ${(moodData.feelings || []).join(', ')}, notes: ${moodData.notes || 'none'}, phase: ${moodData.phase || 'unknown'}. Give a warm wellness insight and 2-3 actionable self-care suggestions.` }])

export const generateMealPlan = (phase, preferences) =>
  askGroq([{ role: 'user', content: `Create a one-day meal plan for a woman in her ${phase} phase of her menstrual cycle. Dietary preferences: ${preferences || 'none'}. Include breakfast, lunch, dinner, 2 snacks. Mention key nutrients per meal.` }])

export const getPregnancyAnswer = (question, week) =>
  askGroq([{ role: 'user', content: `I am ${week} weeks pregnant. My question: ${question}` }])

export const getBreastHealthAdvice = (symptoms) =>
  askGroq([{ role: 'user', content: symptoms.length > 0 ? `Breast health concern - symptoms: ${symptoms.join(', ')}. Give guidance on urgency and next steps.` : 'I just completed my breast self-exam with no symptoms. Give positive reinforcement and monitoring reminders.' }])