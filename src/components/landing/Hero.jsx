// Big opening section: headline, buttons, live statistics and the illustration.
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import HostelIllustration from './HostelIllustration'
import { CountUp } from '../ui/Card'
import { useFetch } from '../../hooks/useFetch'
import { getPublicStats } from '../../services/hostelService'

export default function Hero() {
  const { data: stats } = useFetch(getPublicStats, [])        // real numbers from the database

  const STATS = [                                             // what to show under the buttons
    { label: 'Hostels', value: stats?.hostels },
    { label: 'Beds', value: stats?.beds },
    { label: 'Residents', value: stats?.residents },
    { label: 'Issues resolved', value: stats?.resolved },
  ]

  return (
    <section id="home" className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-2">
      {/* Left: text */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <span className="inline-block rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1 text-xs font-medium text-brand-300">
          Smart Hostel Management System
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          A Smarter Way to Manage <span className="text-gradient">Campus Living.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-400">
          Find a room, track complaints with photos, pay hostel fees and get notices — all in one place for students,
          wardens and administrators.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-cyan-400 px-6 py-3 font-semibold text-navy-950 hover:brightness-110">
            Get Started <ArrowRight size={18} />
          </Link>
          <a href="#how-it-works" className="rounded-xl border border-white/10 px-6 py-3 font-semibold text-slate-200 hover:bg-white/5">
            How it works
          </a>
        </div>

        {/* Live statistics */}
        <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="text-xs text-slate-500">{s.label}</dt>
              <dd className="font-display text-2xl font-bold text-white">
                {stats ? <CountUp value={s.value} /> : '—'}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* Right: illustration */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <HostelIllustration />
      </motion.div>
    </section>
  )
}
