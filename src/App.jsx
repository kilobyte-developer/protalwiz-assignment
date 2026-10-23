import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronDown, Clock3, MapPin, Menu, Search, Sparkles, Ticket, Users, X } from 'lucide-react'
import { api } from './api'

const categories = ['All', 'Technology', 'Business', 'Design', 'Workshop']
const blankEvent = { title: '', category: 'Technology', description: '', event_date: '', event_time: '', venue: '', image_url: '', capacity: 50, status: 'Upcoming' }

function formatDate(date) {
  if (!date) return 'Date to be announced'
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${date}T00:00:00`))
}

function Header({ page, setPage }) {
  return <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
    <button onClick={() => setPage('home')} className="focus-ring flex items-center gap-2" aria-label="Go home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-sage"><Sparkles size={17} /></span>
      <span className="display text-xl font-bold tracking-tight">evently<span className="text-coral">.</span></span>
    </button>
    <nav className="hidden items-center gap-8 text-sm font-semibold text-ink/60 md:flex">
      <button className={`transition-colors hover:text-ink ${page === 'home' ? 'text-ink' : ''}`} onClick={() => setPage('home')}>Discover</button>
      <button className={`transition-colors hover:text-ink ${page === 'admin' ? 'text-ink' : ''}`} onClick={() => setPage('admin')}>Admin dashboard</button>
    </nav>
    <button onClick={() => setPage('admin')} className="focus-ring rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold transition hover:bg-ink hover:text-white md:hidden"><Menu size={18} /></button>
    <button onClick={() => setPage('admin')} className="focus-ring hidden rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold transition hover:bg-ink hover:text-white md:block">Manage events <ArrowRight className="ml-1 inline" size={15} /></button>
  </header>
}

function Notice({ notice, onClose }) {
  if (!notice) return null
  return <div className={`mb-5 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${notice.type === 'success' ? 'border-green-200 bg-green-50 text-green-800' : 'border-red-200 bg-red-50 text-red-800'}`}>
    <span>{notice.message}</span><button className="focus-ring" onClick={onClose} aria-label="Close message"><X size={16} /></button>
  </div>
}

function EventCard({ event, onDetails, index }) {
  const seats = Math.max(0, event.capacity - (event.registration_count || 0))
  return <article className="rise group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-card transition duration-300 hover:-translate-y-1" style={{ animationDelay: `${index * 90}ms` }}>
    <div className="relative h-52 overflow-hidden bg-moss">
      <img src={event.image_url} alt="" className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
      <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-moss">{event.category}</span>
      <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-semibold text-white"><CalendarDays size={15} /> {formatDate(event.event_date)}</span>
    </div>
    <div className="p-5">
      <div className="mb-4 flex items-start justify-between gap-3"><h3 className="display text-xl font-bold leading-tight">{event.title}</h3><span className={`mt-1 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${seats ? 'bg-sage/40 text-moss' : 'bg-coral/15 text-coral'}`}>{seats ? `${seats} seats` : 'Sold out'}</span></div>
      <div className="mb-5 grid gap-2 text-sm text-ink/60"><span className="flex items-center gap-2"><Clock3 size={15} className="text-coral" /> {event.event_time}</span><span className="flex items-center gap-2"><MapPin size={15} className="text-coral" /> {event.venue}</span></div>
      <button onClick={() => onDetails(event)} className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-3 text-sm font-bold text-white transition hover:bg-moss">View details <ArrowRight size={16} /></button>
    </div>
  </article>
}

function RegistrationForm({ event, onDone }) {
  const [form, setForm] = useState({ full_name: '', email: '', contact_number: '', event_id: event.id })
  const [state, setState] = useState({ loading: false, error: '' })
  const submit = async (e) => {
    e.preventDefault(); setState({ loading: true, error: '' })
    try { await api.register(form); onDone({ type: 'success', message: 'You’re on the list! A confirmation has been sent to your inbox.' }) }
    catch (error) { setState({ loading: false, error: error.message }) }
  }
  return <form onSubmit={submit} className="space-y-4">
    {state.error && <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{state.error}</div>}
    <label className="block text-sm font-semibold">Event selection<input readOnly value={event.title} className="mt-2 w-full rounded-xl border border-ink/10 bg-ink/5 px-4 py-3 text-ink/70" /></label>
    <label className="block text-sm font-semibold">Full name<input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="focus-ring mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 outline-none" placeholder="Your name" /></label>
    <label className="block text-sm font-semibold">Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="focus-ring mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 outline-none" placeholder="you@example.com" /></label>
    <label className="block text-sm font-semibold">Contact number<input required pattern="[0-9+() -]{7,20}" value={form.contact_number} onChange={(e) => setForm({ ...form, contact_number: e.target.value })} className="focus-ring mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 outline-none" placeholder="+91 98765 43210" /></label>
    <button disabled={state.loading || !(event.capacity - (event.registration_count || 0))} className="focus-ring w-full rounded-xl bg-coral py-3.5 font-bold text-white transition hover:bg-[#df674e] disabled:cursor-not-allowed disabled:opacity-50">{state.loading ? 'Reserving your seat…' : 'Reserve my seat'}</button>
  </form>
}

function DetailsModal({ event, onClose, onNotice }) {
  const [registered, setRegistered] = useState(false)
  const seats = Math.max(0, event.capacity - (event.registration_count || 0))
  return <div className="fixed inset-0 z-20 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="dialog" aria-modal="true">
    <div className="max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-paper sm:rounded-3xl">
      <div className="relative h-52 sm:h-64"><img src={event.image_url} alt="" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" /><button onClick={onClose} className="focus-ring absolute right-5 top-5 rounded-full bg-paper/90 p-2" aria-label="Close details"><X size={18} /></button><div className="absolute bottom-6 left-6 text-white sm:left-10"><p className="mb-2 text-xs font-bold uppercase tracking-widest text-sage">{event.category}</p><h2 className="display max-w-2xl text-3xl font-bold sm:text-4xl">{event.title}</h2></div></div>
      <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_300px]">
        <div><p className="mb-6 text-lg leading-relaxed text-ink/70">{event.description}</p><div className="grid gap-3 sm:grid-cols-3"><Info icon={<CalendarDays />} label="Date" value={formatDate(event.event_date)} /><Info icon={<Clock3 />} label="Time" value={event.event_time} /><Info icon={<MapPin />} label="Venue" value={event.venue} /></div></div>
        <div className="rounded-2xl bg-white p-5 shadow-card">{registered ? <div className="flex min-h-48 flex-col items-center justify-center text-center"><span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-moss"><Check /></span><h3 className="display text-xl font-bold">You’re registered!</h3><p className="mt-2 text-sm text-ink/60">See you at {event.title}.</p></div> : <><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-ink/50">Spots left</p><p className="display text-3xl font-bold">{seats}</p></div><Ticket className="text-coral" size={27} /></div><RegistrationForm event={event} onDone={(notice) => { setRegistered(true); onNotice(notice) }} /></>}</div>
      </div>
    </div>
  </div>
}

function Info({ icon, label, value }) { return <div className="rounded-xl bg-white p-4"><div className="mb-2 text-coral [&>svg]:h-4 [&>svg]:w-4">{icon}</div><p className="text-xs font-bold uppercase tracking-wider text-ink/45">{label}</p><p className="mt-1 text-sm font-semibold">{value}</p></div> }

function Home({ onDetails }) {
  const [events, setEvents] = useState([]); const [query, setQuery] = useState(''); const [category, setCategory] = useState('All'); const [sort, setSort] = useState('soonest'); const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  useEffect(() => { api.listEvents().then(setEvents).catch((e) => setError(e.message)).finally(() => setLoading(false)) }, [])
  const filtered = useMemo(() => events.filter((e) => (category === 'All' || e.category === category) && `${e.title} ${e.category}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === 'latest' ? new Date(b.event_date) - new Date(a.event_date) : new Date(a.event_date) - new Date(b.event_date)), [events, query, category, sort])
  return <><section className="grain bg-ink text-white"><div className="mx-auto max-w-7xl px-5 pb-16 pt-14 lg:px-8 lg:pb-24 lg:pt-20"><div className="max-w-3xl"><p className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[.2em] text-sage"><span className="h-2 w-2 rounded-full bg-coral" /> Find your next room</p><h1 className="display text-5xl font-bold leading-[.95] sm:text-7xl">Ideas are better <span className="text-sage">together.</span></h1><p className="mt-7 max-w-xl text-lg leading-relaxed text-white/60">Small rooms, big energy. Discover thoughtful events and workshops built for curious people.</p></div><div className="mt-10 flex max-w-3xl flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/50" size={18} /><input aria-label="Search events" value={query} onChange={(e) => setQuery(e.target.value)} className="focus-ring w-full rounded-xl border-0 bg-paper py-4 pl-12 pr-4 text-ink outline-none" placeholder="Search events, topics, or people" /></label><div className="relative"><select aria-label="Sort events" value={sort} onChange={(e) => setSort(e.target.value)} className="focus-ring h-full w-full appearance-none rounded-xl border border-white/20 bg-white/10 px-4 py-4 pr-10 text-sm font-semibold text-white outline-none sm:w-44"><option className="text-ink" value="soonest">Soonest first</option><option className="text-ink" value="latest">Latest first</option></select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" size={16} /></div></div></div></section>
    <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8"><div className="mb-8 flex flex-wrap items-center gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition ${category === item ? 'bg-ink text-white' : 'bg-white text-ink/60 hover:bg-sage/40'}`}>{item}</button>)}</div>{error && <div className="rounded-2xl bg-red-50 p-5 text-red-700">{error}</div>}{loading ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map((n) => <div key={n} className="h-96 animate-pulse rounded-3xl bg-ink/5" />)}</div> : filtered.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((event, index) => <EventCard key={event.id} event={event} index={index} onDetails={onDetails} />)}</div> : <div className="rounded-3xl border border-dashed border-ink/20 bg-white py-20 text-center"><CalendarDays className="mx-auto mb-4 text-ink/30" size={34} /><h2 className="display text-2xl font-bold">No events found</h2><p className="mt-2 text-ink/55">Try another search or category.</p></div>}</main></>
}

export default function App() {
  const [page, setPage] = useState('home'); const [selected, setSelected] = useState(null); const [notice, setNotice] = useState(null)
  return <div className="min-h-screen bg-paper"><Header page={page} setPage={setPage} />{page === 'home' ? <Home onDetails={setSelected} /> : <Admin onNotice={setNotice} />}{selected && <DetailsModal event={selected} onClose={() => setSelected(null)} onNotice={setNotice} />}{notice && <div className="fixed bottom-5 left-1/2 z-30 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2"><Notice notice={notice} onClose={() => setNotice(null)} /></div>}<footer className="mx-auto mt-10 max-w-7xl border-t border-ink/10 px-5 py-8 text-sm text-ink/45 lg:px-8">© 2025 evently. Make space for good ideas.</footer></div>
}

function Admin({ onNotice }) {
  const [events, setEvents] = useState([]); const [stats, setStats] = useState(null); const [loading, setLoading] = useState(true); const [editing, setEditing] = useState(null); const [showForm, setShowForm] = useState(false); const [error, setError] = useState('')
  const load = () => Promise.all([api.listEvents(), api.stats()]).then(([list, summary]) => { setEvents(list); setStats(summary) }).catch((e) => setError(e.message)).finally(() => setLoading(false))
  useEffect(() => { load() }, [])
  const save = async (data) => { try { if (editing) await api.updateEvent(editing.id, data); else await api.createEvent(data); setShowForm(false); setEditing(null); onNotice({ type: 'success', message: editing ? 'Event updated.' : 'Event created.' }); setLoading(true); load() } catch (e) { setError(e.message) } }
  const remove = async (id) => { if (!window.confirm('Delete this event? Registrations associated with it will also be removed.')) return; try { await api.deleteEvent(id); onNotice({ type: 'success', message: 'Event deleted.' }); setLoading(true); load() } catch (e) { setError(e.message) } }
  return <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8"><div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="mb-2 text-sm font-bold uppercase tracking-[.18em] text-coral">Admin workspace</p><h1 className="display text-4xl font-bold sm:text-5xl">Make things happen.</h1></div><button onClick={() => { setEditing(null); setShowForm(true) }} className="focus-ring rounded-xl bg-ink px-5 py-3 text-sm font-bold text-white hover:bg-moss"><span className="mr-2 text-sage">+</span> Create event</button></div>{error && <div className="mb-5 rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}{stats && <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Total events', stats.total_events, CalendarDays], ['Upcoming', stats.upcoming_events, Sparkles], ['Registrations', stats.total_registrations, Users], ['Completed', stats.completed_events, Check]].map(([label, value, Icon]) => <div key={label} className="rounded-2xl bg-white p-5 shadow-card"><Icon className="mb-6 text-coral" size={20} /><p className="text-sm text-ink/50">{label}</p><p className="display mt-1 text-3xl font-bold">{value}</p></div>)}</div>}<section className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-card"><div className="border-b border-ink/10 px-5 py-4"><h2 className="display text-xl font-bold">All events</h2></div>{loading ? <div className="p-8 text-center text-ink/50">Loading events…</div> : events.length ? <div className="divide-y divide-ink/10">{events.map((event) => <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between" key={event.id}><div className="flex items-center gap-4"><img src={event.image_url} alt="" className="h-14 w-14 rounded-xl object-cover" /><div><h3 className="font-bold">{event.title}</h3><p className="mt-1 text-sm text-ink/50">{formatDate(event.event_date)} · {event.registration_count || 0}/{event.capacity} registered</p></div></div><div className="flex items-center gap-3"><span className="rounded-full bg-sage/40 px-3 py-1 text-xs font-bold text-moss">{event.status}</span><button onClick={() => { setEditing(event); setShowForm(true) }} className="focus-ring rounded-lg border border-ink/15 px-3 py-2 text-sm font-semibold">Edit</button><button onClick={() => remove(event.id)} className="focus-ring rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600">Delete</button></div></div>)}</div> : <div className="p-10 text-center text-ink/50">No events yet. Create your first one.</div>}</section>{showForm && <EventForm event={editing || blankEvent} onSave={save} onClose={() => { setShowForm(false); setEditing(null) }} />}</main>
}

function EventForm({ event, onSave, onClose }) {
  const [form, setForm] = useState({ ...blankEvent, ...event }); const update = (key, value) => setForm({ ...form, [key]: value })
  return <div className="fixed inset-0 z-20 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"><form onSubmit={(e) => { e.preventDefault(); onSave({ ...form, capacity: Number(form.capacity) }) }} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-paper p-6 sm:p-8"><div className="mb-6 flex items-center justify-between"><h2 className="display text-2xl font-bold">{event.id ? 'Edit event' : 'Create event'}</h2><button type="button" onClick={onClose} className="focus-ring rounded-full p-2 hover:bg-ink/10"><X size={19} /></button></div><div className="grid gap-4 sm:grid-cols-2">{[['title', 'Event title'], ['category', 'Category'], ['event_date', 'Date'], ['event_time', 'Time'], ['venue', 'Venue'], ['capacity', 'Capacity'], ['image_url', 'Image URL']].map(([key, label]) => <label className="text-sm font-semibold" key={key}>{label}{key === 'category' ? <select value={form[key]} onChange={(e) => update(key, e.target.value)} className="focus-ring mt-2 w-full rounded-xl border border-ink/15 bg-white px-3 py-3 outline-none">{categories.slice(1).map((c) => <option key={c}>{c}</option>)}</select> : <input required={key !== 'image_url'} type={key === 'event_date' ? 'date' : key === 'capacity' ? 'number' : key === 'event_time' ? 'time' : 'text'} value={form[key] || ''} onChange={(e) => update(key, e.target.value)} className="focus-ring mt-2 w-full rounded-xl border border-ink/15 bg-white px-3 py-3 outline-none" />}</label>)}</div><label className="mt-4 block text-sm font-semibold">Description<textarea required value={form.description} onChange={(e) => update('description', e.target.value)} rows="4" className="focus-ring mt-2 w-full resize-none rounded-xl border border-ink/15 bg-white px-3 py-3 outline-none" /></label><label className="mt-4 block text-sm font-semibold">Status<select value={form.status} onChange={(e) => update('status', e.target.value)} className="focus-ring mt-2 w-full rounded-xl border border-ink/15 bg-white px-3 py-3 outline-none">{['Upcoming', 'Ongoing', 'Completed'].map((s) => <option key={s}>{s}</option>)}</select></label><button className="focus-ring mt-6 w-full rounded-xl bg-ink py-3.5 font-bold text-white hover:bg-moss">Save event</button></form></div>
}
