// Cards, page headers and animated statistic tiles.
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'                         // animations

// A rounded panel. "title" and "action" are optional.
export function Card({ title, action, children, className = '' }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}                         // start slightly lower and invisible
      animate={{ opacity: 1, y: 0 }}                          // fade + slide into place
      transition={{ duration: 0.3 }}
      className={`card p-5 ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </motion.section>
  )
}

// Title row at the top of every dashboard page.
export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  )
}

// Counts up from 0 to `value` (used for statistics).
export function CountUp({ value, format = (n) => n }) {
  const [shown, setShown] = useState(0)                       // number currently displayed
  useEffect(() => {
    const target = Number(value) || 0                         // final number
    const start = performance.now()                           // animation start time
    let frame
    const tick = (now) => {
      const progress = Math.min((now - start) / 700, 1)       // 0 → 1 over 700 ms
      setShown(Math.round(target * (1 - Math.pow(1 - progress, 3)))) // ease-out curve
      if (progress < 1) frame = requestAnimationFrame(tick)   // keep going until done
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)                  // stop if the component disappears
  }, [value])
  return <>{format(shown)}</>
}

// Small statistic tile: icon + big number + label.
export function StatCard({ icon: Icon, label, value, hint, format, color = 'text-brand-300' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}                                  // lift a little on hover
      transition={{ duration: 0.3 }}
      className="card p-5"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{label}</p>
        {Icon && <span className={`rounded-lg bg-white/5 p-2 ${color}`}><Icon size={18} /></span>}
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-white">
        <CountUp value={value} format={format} />
      </p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </motion.div>
  )
}
