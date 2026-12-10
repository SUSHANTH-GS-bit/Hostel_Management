// Shown while the app checks whether someone is logged in.
import Logo from './Logo'

export default function FullPageLoader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <div className="animate-pulse"><Logo /></div>
      <p className="text-sm text-slate-400">Loading…</p>
    </div>
  )
}
