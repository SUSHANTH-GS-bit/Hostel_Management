// One button component with a few colour styles, used everywhere.
import { Loader2 } from 'lucide-react'                       // spinner icon shown while loading

const STYLES = {                                              // colours for each variant
  primary: 'bg-brand-400 text-navy-950 hover:bg-brand-300',
  secondary: 'bg-white/5 text-slate-100 border border-white/10 hover:bg-white/10',
  danger: 'bg-rose-500/15 text-rose-300 border border-rose-400/25 hover:bg-rose-500/25',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
}

const SIZES = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' } // padding per size

export default function Button({ variant = 'primary', size = 'md', loading = false, icon: Icon, children, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold
        disabled:cursor-not-allowed disabled:opacity-50 ${STYLES[variant]} ${SIZES[size]} ${className}`}
      disabled={loading || props.disabled}                    // can't click while loading
      {...props}                                              // onClick, type, etc.
    >
      {loading ? <Loader2 size={16} className="animate-spin" /> : Icon && <Icon size={16} />}
      {children}
    </button>
  )
}
