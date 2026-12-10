// Hand-made SVG drawing of a hostel building with gently floating info cards.
import { motion } from 'motion/react'
import { BedDouble, Wrench, CheckCircle2 } from 'lucide-react'

export default function HostelIllustration() {
  const windows = []                                           // build a 4 x 5 grid of windows
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      const lit = (row * 5 + col) % 3 !== 0                    // some windows "lit", some dark
      windows.push(
        <rect key={`${row}-${col}`} x={78 + col * 50} y={120 + row * 52} width="30" height="32" rx="4"
          fill={lit ? '#2dd4bf' : '#1e2e4d'} opacity={lit ? 0.75 : 1} />,
      )
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Building */}
      <svg viewBox="0 0 400 400" className="w-full drop-shadow-[0_20px_60px_rgba(45,212,191,0.15)]" role="img" aria-label="Hostel building illustration">
        <ellipse cx="200" cy="360" rx="170" ry="18" fill="#0a1222" />        {/* shadow on the ground */}
        <rect x="60" y="90" width="280" height="270" rx="14" fill="#0e182c" stroke="#1e2e4d" strokeWidth="2" /> {/* walls */}
        <path d="M45 95 200 30l155 65Z" fill="#15223b" stroke="#2dd4bf" strokeOpacity="0.4" strokeWidth="2" /> {/* roof */}
        <rect x="150" y="50" width="100" height="26" rx="6" fill="#070d1a" stroke="#2dd4bf" strokeOpacity="0.5" /> {/* name board */}
        <text x="200" y="68" textAnchor="middle" fill="#5eead4" fontSize="13" fontFamily="Plus Jakarta Sans" fontWeight="700">HOSTEL</text>
        {windows}
        <rect x="175" y="318" width="50" height="42" rx="6" fill="#22d3ee" opacity="0.85" /> {/* front door */}
        <circle cx="216" cy="340" r="2.5" fill="#070d1a" />                 {/* door handle */}
      </svg>

      {/* Floating card: room status */}
      <motion.div className="glass absolute -left-2 top-16 flex items-center gap-2 rounded-xl px-3 py-2 text-xs sm:-left-8"
        animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
        <BedDouble size={16} className="text-brand-300" /> Room allocated
      </motion.div>

      {/* Floating card: complaint */}
      <motion.div className="glass absolute -right-2 top-40 flex items-center gap-2 rounded-xl px-3 py-2 text-xs sm:-right-6"
        animate={{ y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <Wrench size={16} className="text-cyan-soft" /> Fan repair · In progress
      </motion.div>

      {/* Floating card: payment */}
      <motion.div className="glass absolute bottom-10 left-6 flex items-center gap-2 rounded-xl px-3 py-2 text-xs"
        animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}>
        <CheckCircle2 size={16} className="text-emerald-300" /> Fee paid
      </motion.div>
    </div>
  )
}
