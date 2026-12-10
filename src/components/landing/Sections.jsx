// Features, About and How It Works sections of the landing page.
import { motion } from 'motion/react'
import { BedDouble, Camera, Wallet, Bell, ShieldCheck, BarChart3, UserPlus, Search, ClipboardCheck, Home } from 'lucide-react'

// Fade a block in when it scrolls into view.
function Reveal({ children, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4, delay }}>
      {children}
    </motion.div>
  )
}

// Section title used by all three sections.
function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-300">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-slate-400">{text}</p>}
    </div>
  )
}

const FEATURES = [
  { icon: BedDouble, title: 'Room Explorer', text: 'Browse hostels by floor, see free beds and facilities, and apply in one click.' },
  { icon: Camera, title: 'Complaints with Photos', text: 'Attach up to five photos. Wardens see them and update a clear status timeline.' },
  { icon: Wallet, title: 'Fees & Payments', text: 'See dues, due dates and receipts. Admins configure fee structures per hostel.' },
  { icon: Bell, title: 'Live Notifications', text: 'Approvals, complaint updates and notices arrive instantly, no refresh needed.' },
  { icon: ShieldCheck, title: 'Secure by Design', text: 'Row Level Security: students see only their data, wardens only their hostels.' },
  { icon: BarChart3, title: 'Analytics & Reports', text: 'Live occupancy charts and CSV exports for the hostel office.' },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionTitle eyebrow="Features" title="Everything a campus hostel needs" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05}>
            <div className="card h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-400/30">
              <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-brand-400/10 text-brand-300"><f.icon size={22} /></span>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{f.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="card grid gap-10 p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-300">About</p>
            <h2 className="mt-2 text-3xl font-bold">Built for students, wardens and the hostel office</h2>
          </div>
          <div className="space-y-4 text-slate-400">
            <p>
              HostelHub replaces paper registers and scattered WhatsApp messages with one simple web app. Students apply for
              rooms and raise complaints, wardens manage their own hostels, and administrators see the whole campus.
            </p>
            <p>
              It runs on Supabase (PostgreSQL), so every number you see is live from the database — and room allocation uses
              locked transactions so a bed can never be given to two students.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

const STEPS = [
  { icon: UserPlus, title: 'Register', text: 'Sign up with your USN and college e-mail, then verify your e-mail.' },
  { icon: Search, title: 'Explore & apply', text: 'Filter rooms by hostel, floor and type, then apply for a free bed.' },
  { icon: ClipboardCheck, title: 'Warden approves', text: 'Your warden reviews the application and allocates the room.' },
  { icon: Home, title: 'Move in', text: 'See your room and roommates, pay fees and raise complaints.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionTitle eyebrow="How it works" title="From sign-up to move-in in four steps" />
      <ol className="grid gap-5 md:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <li className="card relative h-full p-6">
              <span className="absolute right-5 top-5 font-display text-4xl font-extrabold text-white/5">0{i + 1}</span>
              <s.icon className="text-brand-300" size={26} />
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{s.text}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
