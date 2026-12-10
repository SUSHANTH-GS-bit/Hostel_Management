// Opening section: headline, buttons and live statistics from the database.
import { Link } from 'react-router-dom'
import { ArrowRight, Building2, BedDouble, Users, CheckCircle2 } from 'lucide-react'
import { useFetch } from '../../hooks/useFetch'
import { getPublicStats } from '../../services/hostelService'

export default function Hero() {
  const { data: stats } = useFetch(getPublicStats, [])        // real numbers from Supabase

  const STATS = [                                             // the four boxes on the right
    { label: 'Hostels', value: stats?.hostels, icon: Building2 },
    { label: 'Beds', value: stats?.beds, icon: BedDouble },
    { label: 'Residents', value: stats?.residents, icon: Users },
    { label: 'Issues resolved', value: stats?.resolved, icon: CheckCircle2 },
  ]

  return (
    <section id="home" className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-2">
      {/* Left: text and buttons */}
      <div>
        <p className="text-sm font-semibold text-brand-300">Smart Hostel Management System</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
          A Smarter Way to Manage <span className="text-brand-300">Campus Living.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-400">
          Find a room, track complaints with photos, pay hostel fees and get notices — all in one place for students,
          wardens and administrators.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-brand-400 px-6 py-3 font-semibold text-navy-950 hover:bg-brand-300">
            Get Started <ArrowRight size={18} />
          </Link>
          <a href="#how-it-works" className="rounded-xl border border-white/10 px-6 py-3 font-semibold text-slate-200 hover:bg-white/5">
            How it works
          </a>
        </div>
      </div>

      {/* Right: live statistics */}
      <div className="grid grid-cols-2 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="card p-6">
            <s.icon className="text-brand-300" size={24} />
            <p className="mt-4 font-display text-3xl font-bold text-white">{stats ? s.value : '—'}</p>
            <p className="text-sm text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
