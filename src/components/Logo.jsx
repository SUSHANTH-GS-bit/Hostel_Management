// HostelHub logo: a house outline + the name.
import { Link } from 'react-router-dom'

export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="flex items-center gap-2" aria-label="HostelHub home">
      <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2dd4bf" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#0e182c" />
        <path d="M14 30 32 16l18 14v18a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2Z" fill="none" stroke="url(#logo-g)" strokeWidth="4" strokeLinejoin="round" />
        <path d="M26 50V38h12v12" fill="none" stroke="url(#logo-g)" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-lg font-bold text-white">Hostel<span className="text-brand-300">Hub</span></span>
    </Link>
  )
}
