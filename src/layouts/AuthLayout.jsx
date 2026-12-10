// Layout for login / register pages: a centred card with the logo.
import { motion } from 'motion/react'
import Logo from '../components/Logo'

export default function AuthLayout({ title, subtitle, children, wide = false }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}                       // fade + slide up on load
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={`glass w-full rounded-2xl p-6 sm:p-8 ${wide ? 'max-w-2xl' : 'max-w-md'}`}
      >
        <Logo />
        <h1 className="mt-6 text-2xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </motion.div>
    </div>
  )
}
