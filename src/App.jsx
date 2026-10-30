import { useEffect, useMemo, useState } from 'react'
import {
  CalendarDays,
  Clock3,
  MapPin,
  Search,
  Sparkles,
  Ticket,
  Users,
  X,
  Layers,
  ShieldCheck,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  Compass,
  ArrowUpRight,
  CheckCircle2,
  Menu,
  AlertCircle,
  Eye,
  Mail,
  Phone
} from 'lucide-react'
import { api } from './api'

const categories = ['All', 'Technology', 'Business', 'Design', 'Workshop']
const blankEvent = {
  title: '',
  category: 'Technology',
  description: '',
  event_date: '',
  event_time: '',
  venue: '',
  image_url: '',
  capacity: 50,
  status: 'Upcoming'
}

function formatDate(date) {
  if (!date) return 'Date TBA'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${date}T00:00:00`))
}

export default function App() {
  const [page, setPage] = useState('home') // 'home' | 'admin'
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [notice, setNotice] = useState(null)

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 antialiased selection:bg-indigo-500 selection:text-white flex flex-col font-sans">
      {/* Floating Glassmorphic Navigation Bar */}
      <nav className="fixed top-4 inset-x-0 z-40 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-stone-200/80 bg-white/80 px-5 py-3.5 backdrop-blur-md shadow-sm">
          <button
            onClick={() => setPage('home')}
            className="flex items-center gap-2.5 transition group focus:outline-none"
            aria-label="EventFlow Home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm group-hover:scale-105 transition-transform">
              <Sparkles size={18} />
            </div>
            <div className="text-left">
              <span className="text-lg font-bold tracking-tight text-slate-900 block leading-tight">
                Event<span className="text-indigo-600">Flow</span>
              </span>
            </div>
          </button>

          <div className="flex items-center gap-3">
            {page === 'admin' ? (
              <button
                onClick={() => setPage('home')}
                className="flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 text-sm font-semibold transition"
              >
                <Compass size={16} />
                <span>Browse Events</span>
              </button>
            ) : null}

            {/* Menu Drawer Toggle */}
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 px-3.5 py-2 text-sm font-semibold text-slate-700 transition"
              aria-label="Open Navigation Drawer"
            >
              <Menu size={18} />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Slide-out Menu / Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative w-full max-w-xs bg-white h-full shadow-2xl p-6 flex flex-col justify-between z-10 animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                    <Sparkles size={16} />
                  </div>
                  <span className="font-bold text-slate-900">EventFlow</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-stone-100 transition"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-8 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400 px-3 mb-2">Navigation</p>
                <button
                  onClick={() => {
                    setPage('home')
                    setMenuOpen(false)
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition ${
                    page === 'home'
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'text-slate-600 hover:bg-stone-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Compass size={18} className={page === 'home' ? 'text-indigo-600' : 'text-slate-400'} />
                    <span>Explore Events</span>
                  </div>
                  {page === 'home' && <span className="h-2 w-2 rounded-full bg-indigo-600" />}
                </button>

                <div className="pt-4 border-t border-stone-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-400 px-3 mb-2">Administration</p>
                  <button
                    onClick={() => {
                      setPage('admin')
                      setMenuOpen(false)
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition ${
                      page === 'admin'
                        ? 'bg-indigo-50 text-indigo-700 font-semibold'
                        : 'text-slate-600 hover:bg-stone-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <ShieldCheck size={18} className={page === 'admin' ? 'text-indigo-600' : 'text-slate-400'} />
                      <span>Admin Management</span>
                    </div>
                    {page === 'admin' && <span className="h-2 w-2 rounded-full bg-indigo-600" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-stone-200 pt-5 text-xs text-stone-400">
              <p className="font-medium text-slate-600">Event & Workshop Portal</p>
              <p className="mt-1">Fullstack Assessment Edition</p>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="pt-24 flex-1">
        {page === 'home' ? (
          <HomeView refreshTrigger={refreshTrigger} onOpenDetails={(event) => setSelectedEvent(event)} />
        ) : (
          <AdminView onNotice={(n) => setNotice(n)} />
        )}
      </div>

      {/* Slide-over Registration & Event Details Drawer */}
      {selectedEvent && (
        <DetailsDrawer
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onNotice={(n) => setNotice(n)}
          onRegistered={() => setRefreshTrigger((prev) => prev + 1)}
        />
      )}

      {/* Toast Notification */}
      {notice && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-in fade-in slide-in-from-bottom duration-200">
          <div
            className={`flex items-start gap-3 p-4 rounded-2xl shadow-xl border ${
              notice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {notice.type === 'success' ? (
              <CheckCircle2 className="text-emerald-600 mt-0.5 shrink-0" size={19} />
            ) : (
              <AlertCircle className="text-rose-600 mt-0.5 shrink-0" size={19} />
            )}
            <div className="flex-1 text-sm font-medium">{notice.message}</div>
            <button
              onClick={() => setNotice(null)}
              className="p-1 rounded-lg hover:bg-black/5 text-current/60 hover:text-current transition"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <footer className="mt-20 border-t border-stone-200/80 bg-white/60 py-8 text-center text-sm text-stone-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 EventFlow. Engineered with React, Express & Supabase.</p>
          <div className="flex items-center gap-4 text-xs font-semibold text-stone-600">
            <span>Responsive Architecture</span>
            <span>•</span>
            <span>Real-time Seats</span>
            <span>•</span>
            <span>PostgreSQL Data Layer</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* =========================================================================
   PUBLIC HOME / DISCOVERY VIEW
   ========================================================================= */

function HomeView({ onOpenDetails, refreshTrigger }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('soonest')

  useEffect(() => {
    api
      .listEvents()
      .then((data) => setEvents(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [refreshTrigger])

  const filteredEvents = useMemo(() => {
    return events
      .filter((ev) => {
        const matchesCategory = category === 'All' || ev.category === category
        const matchesQuery =
          `${ev.title} ${ev.description} ${ev.venue} ${ev.category}`
            .toLowerCase()
            .includes(query.toLowerCase())
        return matchesCategory && matchesQuery
      })
      .sort((a, b) => {
        const dateA = new Date(a.event_date).getTime()
        const dateB = new Date(b.event_date).getTime()
        return sort === 'latest' ? dateB - dateA : dateA - dateB
      })
  }, [events, query, category, sort])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white pt-14 pb-16 px-6 sm:px-12 mt-4 shadow-xl border border-slate-800">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300 mb-6 backdrop-blur-sm">
            <Sparkles size={14} className="text-indigo-400" />
            <span>Discover Curated Workshops & Tech Meetups</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Learn directly from{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-indigo-200 to-emerald-300">
              experienced minds.
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300/90 leading-relaxed font-normal">
            Explore upcoming in-person workshops, tech keynotes, and masterclasses. Reserve your seat seamlessly with instant confirmation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 pt-4 border-t border-slate-800/90 text-sm">
            <div>
              <span className="text-2xl font-bold text-white block">{events.length}</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Events</span>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <span className="text-2xl font-bold text-white block">
                {events.reduce((acc, ev) => acc + (ev.registration_count || 0), 0)}
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Attendees Registered</span>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <span className="text-2xl font-bold text-emerald-400 block">100%</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Verified Hosts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Controls: Search Bar & Filters */}
      <section className="mt-10">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={19} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by event title, venue, or keywords..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-stone-200 bg-white text-slate-900 placeholder:text-stone-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500 whitespace-nowrap hidden sm:inline">
              Sort by:
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3.5 py-3 rounded-2xl border border-stone-200 bg-white text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition"
            >
              <option value="soonest">Date: Soonest First</option>
              <option value="latest">Date: Latest First</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                category === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white border border-stone-200 text-slate-600 hover:bg-stone-100 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Events Grid */}
      <section className="mt-8">
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-800 text-sm font-medium mb-6">
            <div className="flex items-center gap-2 font-bold mb-1">
              <AlertCircle size={18} />
              <span>Failed to fetch events</span>
            </div>
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm animate-pulse space-y-4"
              >
                <div className="h-48 rounded-2xl bg-stone-200" />
                <div className="h-5 w-2/3 rounded bg-stone-200" />
                <div className="h-4 w-1/2 rounded bg-stone-100" />
                <div className="h-10 rounded-xl bg-stone-200 mt-4" />
              </div>
            ))}
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCardItem key={event.id} event={event} onSelect={() => onOpenDetails(event)} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-stone-300 bg-white py-16 px-6 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-4">
              <Search size={26} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No events found</h3>
            <p className="mt-1 text-sm text-stone-500 max-w-sm mx-auto">
              We couldn't find any events matching "{query}" in {category}. Try clearing your filters or search query.
            </p>
            <button
              onClick={() => {
                setQuery('')
                setCategory('All')
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-slate-800 transition"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

/* =========================================================================
   EVENT CARD (Modern vertical card with occupancy progress bar)
   ========================================================================= */

function EventCardItem({ event, onSelect }) {
  const registered = event.registration_count || 0
  const capacity = event.capacity || 1
  const seatsLeft = Math.max(0, capacity - registered)
  const isFull = seatsLeft === 0
  const occupancyPercent = Math.min(100, Math.round((registered / capacity) * 100))

  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div>
        {/* Cover Image & Badges */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-100">
          <img
            src={
              event.image_url ||
              'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'
            }
            alt={event.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

          {/* Category Chip */}
          <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-800 shadow-sm">
            {event.category}
          </span>

          {/* Status Badge */}
          <span
            className={`absolute top-3.5 right-3.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide backdrop-blur-md ${
              isFull
                ? 'bg-rose-500/90 text-white'
                : event.status === 'Completed'
                ? 'bg-stone-500/90 text-white'
                : 'bg-emerald-500/90 text-white'
            }`}
          >
            {isFull ? 'Sold Out' : event.status}
          </span>

          {/* Date pill overlay at bottom of image */}
          <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-xs font-semibold text-white">
            <CalendarDays size={14} className="text-indigo-300" />
            <span>{formatDate(event.event_date)}</span>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
            {event.title}
          </h3>
          <p className="mt-2 text-xs text-stone-500 line-clamp-2 leading-relaxed">
            {event.description}
          </p>

          <div className="mt-4 space-y-2 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2 text-stone-600">
              <Clock3 size={14} className="text-indigo-500 shrink-0" />
              <span>{event.event_time}</span>
            </div>
            <div className="flex items-center gap-2 text-stone-600">
              <MapPin size={14} className="text-indigo-500 shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer: Occupancy Bar & Action Button */}
      <div className="px-5 pb-5 pt-2 border-t border-stone-100 bg-stone-50/50">
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="text-stone-500">Available Spots</span>
            <span className={isFull ? 'text-rose-600 font-bold' : 'text-slate-800'}>
              {isFull ? 'No seats left' : `${seatsLeft} of ${capacity} remaining`}
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isFull
                  ? 'bg-rose-500'
                  : occupancyPercent > 80
                  ? 'bg-amber-500'
                  : 'bg-indigo-600'
              }`}
              style={{ width: `${occupancyPercent}%` }}
            />
          </div>
        </div>

        <button
          onClick={onSelect}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white py-2.5 text-xs font-bold shadow-sm transition group/btn"
        >
          <span>View Details & Register</span>
          <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </article>
  )
}

/* =========================================================================
   SLIDE-OVER DRAWER (Event Details + Dynamic Registration Form)
   ========================================================================= */

function DetailsDrawer({ event, onClose, onNotice, onRegistered }) {
  const [registeredSuccess, setRegisteredSuccess] = useState(false)
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    contact_number: '',
    event_id: event.id
  })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const [currentCount, setCurrentCount] = useState(event.registration_count || 0)
  const seatsLeft = Math.max(0, event.capacity - currentCount)
  const isSoldOut = seatsLeft <= 0

  const handleRegister = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setFormError('')

    try {
      await api.register(form)
      setCurrentCount((prev) => prev + 1)
      setRegisteredSuccess(true)
      if (onRegistered) onRegistered()
      onNotice({
        type: 'success',
        message: `Registered! Confirmation reserved for ${form.email}.`
      })
    } catch (err) {
      setFormError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <aside className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
        {/* Cover Header */}
        <div className="relative h-60 w-full shrink-0 bg-slate-900">
          <img
            src={
              event.image_url ||
              'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'
            }
            alt={event.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/40 text-white hover:bg-black/70 flex items-center justify-center backdrop-blur-md transition"
            aria-label="Close drawer"
          >
            <X size={18} />
          </button>

          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-block rounded-full bg-indigo-500/90 text-white px-3 py-0.5 text-xs font-bold uppercase tracking-wider mb-2">
              {event.category}
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight leading-snug">
              {event.title}
            </h2>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
          <div>
            {/* Quick Meta Cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-3 text-center">
                <CalendarDays size={18} className="mx-auto text-indigo-600 mb-1" />
                <p className="text-[10px] font-bold uppercase text-stone-400">Date</p>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{formatDate(event.event_date)}</p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-3 text-center">
                <Clock3 size={18} className="mx-auto text-indigo-600 mb-1" />
                <p className="text-[10px] font-bold uppercase text-stone-400">Time</p>
                <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">{event.event_time}</p>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-3 text-center">
                <Ticket size={18} className="mx-auto text-indigo-600 mb-1" />
                <p className="text-[10px] font-bold uppercase text-stone-400">Seats</p>
                <p className="text-xs font-bold text-slate-800 mt-0.5">
                  {isSoldOut ? '0 left' : `${seatsLeft} left`}
                </p>
              </div>
            </div>

            {/* Venue & Description */}
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Venue</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 mt-1">
                  <MapPin size={16} className="text-indigo-600 shrink-0" />
                  <span>{event.venue}</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">About the Event</p>
                <p className="text-sm text-stone-600 leading-relaxed mt-1 whitespace-pre-line">
                  {event.description}
                </p>
              </div>
            </div>
          </div>

          {/* Registration Section */}
          <div className="border-t border-stone-200 pt-6">
            <h3 className="text-base font-bold text-slate-900 mb-1">Reserve Your Spot</h3>
            <p className="text-xs text-stone-500 mb-4">
              Enter your contact details to register for this workshop.
            </p>

            {registeredSuccess ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white mb-3">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-base font-bold text-emerald-900">Registration Confirmed!</h4>
                <p className="text-xs text-emerald-700 mt-1">
                  We've reserved 1 ticket for you. Check your email for event check-in instructions.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 rounded-xl bg-emerald-800 text-white px-5 py-2 text-xs font-bold hover:bg-emerald-900 transition"
                >
                  Done
                </button>
              </div>
            ) : isSoldOut ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-center text-rose-800">
                <AlertCircle size={24} className="mx-auto mb-2 text-rose-600" />
                <p className="text-sm font-bold">This event has reached full capacity.</p>
                <p className="text-xs text-rose-600 mt-1">
                  Registrations are currently closed. Please check back later or explore other sessions.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3.5">
                {formError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800 flex items-start gap-2">
                    <AlertCircle size={15} className="mt-0.5 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    placeholder="e.g. Alex Henderson"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Contact Number</label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9+() -]{7,20}"
                    value={form.contact_number}
                    onChange={(e) => setForm({ ...form, contact_number: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full mt-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 text-xs uppercase tracking-wider shadow-md hover:shadow-indigo-500/25 transition disabled:opacity-50"
                >
                  {submitting ? 'Registering Seat...' : 'Confirm Registration'}
                </button>
              </form>
            )}
          </div>
        </div>
      </aside>
    </div>
  )
}

/* =========================================================================
   ADMIN DASHBOARD VIEW (Metric Cards + Data Table + View Attendees Modal)
   ========================================================================= */

function AdminView({ onNotice }) {
  const [events, setEvents] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingEvent, setEditingEvent] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [searchTable, setSearchTable] = useState('')
  const [selectedEventAttendees, setSelectedEventAttendees] = useState(null)

  const loadData = () => {
    setLoading(true)
    Promise.all([api.listEvents(), api.stats()])
      .then(([list, summary]) => {
        setEvents(list)
        setStats(summary)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleSave = async (data) => {
    try {
      if (editingEvent) {
        await api.updateEvent(editingEvent.id, data)
        onNotice({ type: 'success', message: 'Event successfully updated.' })
      } else {
        await api.createEvent(data)
        onNotice({ type: 'success', message: 'New event created successfully.' })
      }
      setFormOpen(false)
      setEditingEvent(null)
      loadData()
    } catch (err) {
      onNotice({ type: 'error', message: err.message })
    }
  }

  const handleDelete = async (id, title) => {
    const ok = window.confirm(
      `Are you sure you want to delete "${title}"? All associated registrations will also be permanently removed.`
    )
    if (!ok) return

    try {
      await api.deleteEvent(id)
      onNotice({ type: 'success', message: `Event "${title}" deleted.` })
      loadData()
    } catch (err) {
      onNotice({ type: 'error', message: err.message })
    }
  }

  const handleQuickStatusChange = async (event, newStatus) => {
    try {
      await api.updateEvent(event.id, { ...event, status: newStatus })
      onNotice({ type: 'success', message: `Status updated to ${newStatus}.` })
      loadData()
    } catch (err) {
      onNotice({ type: 'error', message: err.message })
    }
  }

  const filteredEvents = events.filter((ev) =>
    `${ev.title} ${ev.category} ${ev.venue} ${ev.status}`
      .toLowerCase()
      .includes(searchTable.toLowerCase())
  )

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck size={16} />
            <span>Admin Management Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Event Administration
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Create, edit, view registrations, update status, and manage portal events.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingEvent(null)
            setFormOpen(true)
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 text-xs font-bold shadow-md hover:shadow-indigo-500/25 transition shrink-0"
        >
          <Plus size={16} />
          <span>Create New Event</span>
        </button>
      </div>

      {/* Metrics / Summary Cards (Module C requirements: Total Events, Upcoming Events, Total Registrations, Completed Events) */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Total Events</span>
              <Layers size={18} className="text-indigo-600" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.total_events}</p>
            <p className="text-[11px] text-stone-500 mt-1 font-medium">All recorded events</p>
          </div>

          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Upcoming Events</span>
              <Sparkles size={18} className="text-emerald-600" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.upcoming_events}</p>
            <p className="text-[11px] text-emerald-600 mt-1 font-medium">Scheduled for future</p>
          </div>

          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Total Registrations</span>
              <Users size={18} className="text-indigo-600" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.total_registrations}</p>
            <p className="text-[11px] text-stone-500 mt-1 font-medium">Total registered seats</p>
          </div>

          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-400 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Completed Events</span>
              <CheckCircle2 size={18} className="text-stone-500" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.completed_events}</p>
            <p className="text-[11px] text-stone-500 mt-1 font-medium">Finished events</p>
          </div>
        </div>
      )}

      {/* Modern Data Table */}
      <div className="rounded-3xl border border-stone-200/90 bg-white shadow-sm overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-slate-900 text-base">Manage Events</h2>
            <span className="rounded-full bg-stone-100 text-stone-600 px-2.5 py-0.5 text-xs font-bold">
              {events.length}
            </span>
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={15} />
            <input
              type="text"
              value={searchTable}
              onChange={(e) => setSearchTable(e.target.value)}
              placeholder="Filter events..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-stone-400 text-sm font-medium">
            Loading database records...
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  <th className="py-3.5 px-5">Event</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Date & Time</th>
                  <th className="py-3.5 px-4">Registrations & Capacity</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs font-medium text-slate-700">
                {filteredEvents.map((ev) => {
                  const registered = ev.registration_count || 0
                  const capacity = ev.capacity || 1
                  const pct = Math.min(100, Math.round((registered / capacity) * 100))

                  return (
                    <tr key={ev.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              ev.image_url ||
                              'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'
                            }
                            alt=""
                            className="h-11 w-11 rounded-xl object-cover shrink-0 border border-stone-200"
                          />
                          <div>
                            <p className="font-bold text-slate-900 text-sm leading-snug">{ev.title}</p>
                            <p className="text-[11px] text-stone-400 truncate max-w-xs">{ev.venue}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <span className="rounded-lg bg-stone-100 text-stone-700 px-2.5 py-1 text-[11px] font-semibold">
                          {ev.category}
                        </span>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <p className="font-bold text-slate-900">{formatDate(ev.event_date)}</p>
                        <p className="text-[11px] text-stone-400">{ev.event_time}</p>
                      </td>

                      <td className="py-4 px-4 min-w-[190px]">
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <button
                            onClick={() => setSelectedEventAttendees(ev)}
                            className="font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition"
                            title="Click to view attendee list"
                          >
                            <span>{registered} registered</span>
                            <Eye size={12} />
                          </button>
                          <span className="text-stone-400">Cap: {capacity}</span>
                        </div>
                        <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              pct >= 100
                                ? 'bg-rose-500'
                                : pct > 75
                                ? 'bg-amber-500'
                                : 'bg-indigo-600'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <select
                          value={ev.status}
                          onChange={(e) => handleQuickStatusChange(ev, e.target.value)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold border transition ${
                            ev.status === 'Upcoming'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : ev.status === 'Ongoing'
                              ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                              : 'bg-stone-100 text-stone-600 border-stone-200'
                          }`}
                        >
                          <option value="Upcoming">Upcoming</option>
                          <option value="Ongoing">Ongoing</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>

                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => setSelectedEventAttendees(ev)}
                            className="p-1.5 rounded-lg border border-stone-200 text-stone-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition"
                            title="View Attendees"
                          >
                            <Users size={14} />
                          </button>
                          <button
                            onClick={() => {
                              setEditingEvent(ev)
                              setFormOpen(true)
                            }}
                            className="p-1.5 rounded-lg border border-stone-200 text-stone-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition"
                            title="Edit Event"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(ev.id, ev.title)}
                            className="p-1.5 rounded-lg border border-stone-200 text-stone-600 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition"
                            title="Delete Event (confirmation required)"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-stone-400 text-sm font-medium">
            No events match your table filter.
          </div>
        )}
      </div>

      {/* View Registrations / Attendees Modal */}
      {selectedEventAttendees && (
        <AttendeesModal
          event={selectedEventAttendees}
          onClose={() => setSelectedEventAttendees(null)}
        />
      )}

      {/* Event Create / Edit Modal Form */}
      {formOpen && (
        <EventFormModal
          event={editingEvent || blankEvent}
          onSave={handleSave}
          onClose={() => {
            setFormOpen(false)
            setEditingEvent(null)
          }}
        />
      )}
    </div>
  )
}

/* =========================================================================
   ATTENDEES / REGISTRATIONS MODAL (Module C: View registration details)
   ========================================================================= */

function AttendeesModal({ event, onClose }) {
  const [attendees, setAttendees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .listRegistrations(event.id)
      .then((data) => setAttendees(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [event.id])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-indigo-600 tracking-wider">
              Registered Attendees ({attendees.length})
            </span>
            <h2 className="text-base font-bold text-slate-900 mt-0.5">{event.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-slate-800 hover:bg-stone-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-800 mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center text-stone-400 text-xs font-medium">
              Loading attendee records...
            </div>
          ) : attendees.length > 0 ? (
            <div className="divide-y divide-stone-100">
              {attendees.map((attendee, index) => (
                <div key={attendee.id || index} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{attendee.full_name}</p>
                    <div className="flex items-center gap-3 text-xs text-stone-500 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Mail size={12} className="text-stone-400" />
                        {attendee.email}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Phone size={12} className="text-stone-400" />
                        {attendee.contact_number}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-stone-400 font-medium">
                    {formatDate(attendee.created_at?.split('T')[0])}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-stone-400 text-xs font-medium">
              No attendees registered for this event yet.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-stone-200 bg-stone-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

/* =========================================================================
   EVENT EDIT / CREATE MODAL FORM
   ========================================================================= */

function EventFormModal({ event, onSave, onClose }) {
  const [formData, setFormData] = useState({ ...blankEvent, ...event })

  const update = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      ...formData,
      capacity: Number(formData.capacity)
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {event.id ? 'Edit Event Details' : 'Create New Event'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-slate-800 hover:bg-stone-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Event Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder="e.g. Next-Gen Web Architecture Summit"
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => update('category', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {categories.slice(1).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => update('status', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Upcoming">Upcoming</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Event Date</label>
              <input
                type="date"
                required
                value={formData.event_date}
                onChange={(e) => update('event_date', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Time Range</label>
              <input
                type="text"
                required
                value={formData.event_time}
                onChange={(e) => update('event_time', e.target.value)}
                placeholder="e.g. 10:00 AM - 1:00 PM"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Venue Location</label>
              <input
                type="text"
                required
                value={formData.venue}
                onChange={(e) => update('venue', e.target.value)}
                placeholder="e.g. Innovation Hub, Bengaluru"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Total Capacity</label>
              <input
                type="number"
                min="1"
                required
                value={formData.capacity}
                onChange={(e) => update('capacity', e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Image URL</label>
            <input
              type="url"
              value={formData.image_url}
              onChange={(e) => update('image_url', e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Detailed description of the workshop, speakers, and topics..."
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-stone-200 text-slate-600 hover:bg-stone-50 text-xs font-bold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition"
            >
              {event.id ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
