import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { createClient } from '@supabase/supabase-js'

const app = express()
const port = process.env.PORT || 3001
const supabase = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null

app.use(cors())
app.use(express.json())

app.get('/', (_req, res) => {
  res.json({ name: 'Evently API', status: 'ok', endpoints: ['/api/events', '/api/registrations', '/api/admin/stats'] })
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database_configured: Boolean(supabase) })
})

function requireDatabase(res) {
  if (!supabase) {
    res.status(503).json({ error: 'Database is not configured. Copy .env.example to .env and add Supabase credentials.' })
    return false
  }
  return true
}

function validateEvent(body) {
  const required = ['title', 'category', 'description', 'event_date', 'event_time', 'venue', 'capacity', 'status']
  const missing = required.find((key) => body[key] === undefined || body[key] === '')
  if (missing) return `The ${missing.replace('_', ' ')} field is required.`
  if (!['Technology', 'Business', 'Design', 'Workshop'].includes(body.category)) return 'Choose a valid category.'
  if (!['Upcoming', 'Ongoing', 'Completed'].includes(body.status)) return 'Choose a valid status.'
  if (!Number.isInteger(Number(body.capacity)) || Number(body.capacity) < 1) return 'Capacity must be a positive whole number.'
  return null
}

async function withCounts(events) {
  return Promise.all(events.map(async (event) => {
    const { count, error } = await supabase.from('registrations').select('id', { count: 'exact', head: true }).eq('event_id', event.id)
    if (error) throw error
    return { ...event, registration_count: count || 0 }
  }))
}

app.get('/api/events', async (_req, res) => {
  if (!requireDatabase(res)) return
  const { data, error } = await supabase.from('events').select('*').order('event_date', { ascending: true })
  if (error) return res.status(500).json({ error: error.message })
  try { return res.json(await withCounts(data || [])) } catch (err) { return res.status(500).json({ error: err.message }) }
})

app.get('/api/events/:id', async (req, res) => {
  if (!requireDatabase(res)) return
  const { data, error } = await supabase.from('events').select('*').eq('id', req.params.id).single()
  if (error || !data) return res.status(404).json({ error: 'Event not found.' })
  try { return res.json((await withCounts([data]))[0]) } catch (err) { return res.status(500).json({ error: err.message }) }
})

app.post('/api/events', async (req, res) => {
  if (!requireDatabase(res)) return
  const validationError = validateEvent(req.body)
  if (validationError) return res.status(400).json({ error: validationError })
  const { data, error } = await supabase.from('events').insert({ ...req.body, capacity: Number(req.body.capacity) }).select().single()
  if (error) return res.status(500).json({ error: error.message })
  return res.status(201).json(data)
})

app.put('/api/events/:id', async (req, res) => {
  if (!requireDatabase(res)) return
  const validationError = validateEvent(req.body)
  if (validationError) return res.status(400).json({ error: validationError })
  const { count } = await supabase.from('registrations').select('id', { count: 'exact', head: true }).eq('event_id', req.params.id)
  if (Number(req.body.capacity) < (count || 0)) return res.status(400).json({ error: `Capacity cannot be lower than current registrations (${count}).` })
  const { data, error } = await supabase.from('events').update({ ...req.body, capacity: Number(req.body.capacity) }).eq('id', req.params.id).select().single()
  if (error || !data) return res.status(error ? 500 : 404).json({ error: error?.message || 'Event not found.' })
  return res.json(data)
})

app.delete('/api/events/:id', async (req, res) => {
  if (!requireDatabase(res)) return
  const { error } = await supabase.from('events').delete().eq('id', req.params.id)
  if (error) return res.status(500).json({ error: error.message })
  return res.status(204).end()
})

app.post('/api/registrations', async (req, res) => {
  if (!requireDatabase(res)) return
  const { full_name, email, contact_number, event_id } = req.body
  if (!full_name || !email || !contact_number || !event_id) return res.status(400).json({ error: 'All registration fields are required.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' })
  if (!/^[0-9+() -]{7,20}$/.test(contact_number)) return res.status(400).json({ error: 'Enter a valid contact number.' })
  const { data: event, error: eventError } = await supabase.from('events').select('id, capacity').eq('id', event_id).single()
  if (eventError || !event) return res.status(404).json({ error: 'Event not found.' })
  const { count } = await supabase.from('registrations').select('id', { count: 'exact', head: true }).eq('event_id', event_id)
  if ((count || 0) >= event.capacity) return res.status(409).json({ error: 'This event is full.' })
  const { data, error } = await supabase.from('registrations').insert({ full_name, email: email.toLowerCase().trim(), contact_number, event_id }).select().single()
  if (error) {
    if (error.code === '23505') return res.status(409).json({ error: 'This email is already registered for the event.' })
    return res.status(500).json({ error: error.message })
  }
  return res.status(201).json(data)
})

app.get('/api/events/:id/registrations', async (req, res) => {
  if (!requireDatabase(res)) return
  const { data, error } = await supabase.from('registrations').select('*').eq('event_id', req.params.id).order('created_at', { ascending: false })
  if (error) return res.status(500).json({ error: error.message })
  return res.json(data || [])
})

app.get('/api/admin/stats', async (_req, res) => {
  if (!requireDatabase(res)) return
  const [{ count: total_events }, { count: total_registrations }, { count: upcoming_events }, { count: completed_events }] = await Promise.all([
    supabase.from('events').select('id', { count: 'exact', head: true }),
    supabase.from('registrations').select('id', { count: 'exact', head: true }),
    supabase.from('events').select('id', { count: 'exact', head: true }).eq('status', 'Upcoming'),
    supabase.from('events').select('id', { count: 'exact', head: true }).eq('status', 'Completed'),
  ])
  return res.json({ total_events: total_events || 0, total_registrations: total_registrations || 0, upcoming_events: upcoming_events || 0, completed_events: completed_events || 0 })
})

app.listen(port, () => console.log(`Evently API listening on http://localhost:${port}`))
