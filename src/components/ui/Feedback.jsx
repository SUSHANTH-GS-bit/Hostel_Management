// Small "status" pieces: badges, loading skeletons, empty and error states.
import { Inbox, AlertCircle, RotateCw } from 'lucide-react'
import { titleCase } from '../../utils/format'

// Colour for each status word used in the app.
const BADGE_COLORS = {
  pending: 'bg-amber-400/10 text-amber-300 border-amber-400/20',
  submitted: 'bg-amber-400/10 text-amber-300 border-amber-400/20',
  reviewed: 'bg-sky-400/10 text-sky-300 border-sky-400/20',
  assigned: 'bg-indigo-400/10 text-indigo-300 border-indigo-400/20',
  in_progress: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/20',
  approved: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  resolved: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  paid: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  active: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  available: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  rejected: 'bg-rose-400/10 text-rose-300 border-rose-400/20',
  overdue: 'bg-rose-400/10 text-rose-300 border-rose-400/20',
  urgent: 'bg-rose-400/10 text-rose-300 border-rose-400/20',
  high: 'bg-orange-400/10 text-orange-300 border-orange-400/20',
  important: 'bg-orange-400/10 text-orange-300 border-orange-400/20',
  maintenance: 'bg-orange-400/10 text-orange-300 border-orange-400/20',
  full: 'bg-rose-400/10 text-rose-300 border-rose-400/20',
}
const DEFAULT_BADGE = 'bg-white/5 text-slate-300 border-white/10' // anything else (cancelled, low, …)

export function Badge({ status, children }) {                // <Badge status="pending" />
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${BADGE_COLORS[status] || DEFAULT_BADGE}`}>
      {children || titleCase(status)}
    </span>
  )
}

export function Skeleton({ className = 'h-4 w-full' }) {      // grey shimmering placeholder
  return <div className={`skeleton ${className}`} />
}

export function SkeletonRows({ rows = 5 }) {                  // placeholder for a table/list
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
    </div>
  )
}

export function EmptyState({ icon: Icon = Inbox, title, message, action }) { // "nothing here yet"
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 px-6 py-12 text-center">
      <Icon className="mb-3 text-slate-500" size={36} />
      <p className="font-medium text-white">{title}</p>
      {message && <p className="mt-1 max-w-sm text-sm text-slate-400">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {           // shown when loading failed
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-rose-400/20 bg-rose-500/5 p-6 text-center">
      <AlertCircle className="text-rose-300" />
      <p className="text-sm text-rose-200">{message}</p>
      {onRetry && (
        <button onClick={() => onRetry()} className="inline-flex items-center gap-1 text-sm text-brand-300 hover:underline">
          <RotateCw size={14} /> Try again
        </button>
      )}
    </div>
  )
}
