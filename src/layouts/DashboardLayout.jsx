// The frame around every dashboard page: sidebar on the left, top bar, and
// the page itself in the middle (<Outlet />). Same design for all three roles.
import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { NAV } from './navigation'
import Logo from '../components/Logo'
import NotificationBell from '../components/NotificationBell'
import { initials, titleCase } from '../utils/format'

export default function DashboardLayout() {
  const { profile, signOut } = useAuth()                     // logged-in user
  const navigate = useNavigate()                             // to change page in code
  const location = useLocation()                             // current URL (for page animation)
  const [menuOpen, setMenuOpen] = useState(false)            // mobile sidebar open?
  const links = NAV[profile.role]                            // this role's sidebar links

  const handleLogout = async () => {
    await signOut()                                          // end the session
    navigate('/login')                                       // back to login page
  }

  // The sidebar content (used on desktop and inside the mobile drawer).
  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5"><Logo to={`/${profile.role}`} /></div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={() => setMenuOpen(false)}                // close drawer after clicking on mobile
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                isActive ? 'bg-brand-400/10 text-brand-300' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
          >
            <link.icon size={18} />
            {link.label}
          </NavLink>
        ))}
      </nav>
      <button onClick={handleLogout} className="m-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-rose-500/10 hover:text-rose-300">
        <LogOut size={18} /> Log out
      </button>
    </div>
  )

  return (
    <div className="min-h-screen lg:pl-64">
      {/* Desktop sidebar (always visible on large screens) */}
      <aside className="glass fixed inset-y-0 left-0 hidden w-64 border-r border-white/5 lg:block">{sidebar}</aside>

      {/* Mobile sidebar (slides in) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside className="glass fixed inset-y-0 left-0 z-50 w-64 lg:hidden"
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }} transition={{ duration: 0.25 }}>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="absolute right-3 top-5 text-slate-400"><X /></button>
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/5 bg-navy-900/80 px-4 py-3 backdrop-blur-xl sm:px-6">
        <button onClick={() => setMenuOpen(true)} aria-label="Open menu" className="rounded-lg p-2 text-slate-300 hover:bg-white/5 lg:hidden">
          <Menu size={20} />
        </button>
        <p className="hidden text-sm text-slate-400 sm:block">{titleCase(profile.role)} dashboard</p>
        <div className="ml-auto flex items-center gap-3">
          <NotificationBell />
          <button onClick={() => navigate(`/${profile.role}/profile`)} className="flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-white/5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-cyan-400 text-sm font-bold text-navy-950">
              {initials(profile.full_name)}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-medium text-white">{profile.full_name || profile.email}</span>
              <span className="block text-xs text-slate-400">{profile.usn || profile.email}</span>
            </span>
          </button>
        </div>
      </header>

      {/* The page itself, with a gentle fade between pages */}
      <motion.main key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }} className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        <Outlet />
      </motion.main>
    </div>
  )
}
