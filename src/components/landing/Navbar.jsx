// Top navigation bar of the landing page.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../Logo'

const LINKS = [                                             // section links (scroll to #id)
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#about', label: 'About' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)                   // mobile menu open?

  return (
    <header className="glass fixed inset-x-0 top-0 z-40 border-b border-white/5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {LINKS.map((l) => <li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>)}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="text-sm font-medium text-slate-200 hover:text-white">Login</Link>
          <Link to="/register" className="rounded-xl bg-gradient-to-r from-brand-400 to-cyan-400 px-4 py-2 text-sm font-semibold text-navy-950 hover:brightness-110">
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="text-slate-200 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="space-y-1 border-t border-white/5 px-4 pb-4 md:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-white/5">{l.label}</a>
          ))}
          <Link to="/login" className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-white/5">Login</Link>
          <Link to="/register" className="block rounded-lg bg-brand-400 px-3 py-2 text-center font-semibold text-navy-950">Get Started</Link>
        </div>
      )}
    </header>
  )
}
