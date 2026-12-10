// Toasts = small pop-up messages ("Saved!", "Something went wrong").
// Usage:  const toast = useToast();  toast.success('Saved');  toast.error('Oops')
import { createContext, useContext, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'motion/react'           // animations
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'  // icons

const ToastContext = createContext(null)                           // shared toast functions

const ICONS = { success: CheckCircle2, error: AlertCircle, info: Info } // icon per toast type
const COLORS = {                                                   // border/icon colour per type
  success: 'border-emerald-400/30 text-emerald-300',
  error: 'border-rose-400/30 text-rose-300',
  info: 'border-cyan-400/30 text-cyan-300',
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])                         // list of visible toasts

  const remove = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []) // close one

  const show = useCallback((type, message) => {                    // add a toast
    const id = crypto.randomUUID()                                 // unique id
    setToasts((list) => [...list, { id, type, message }])          // put it on screen
    setTimeout(() => remove(id), 4000)                             // auto-close after 4 seconds
  }, [remove])

  const api = {                                                    // the functions pages will call
    success: (m) => show('success', m),
    error: (m) => show('error', m),
    info: (m) => show('info', m),
  }

  return (
    <ToastContext.Provider value={api}>
      {children}
      {/* Toast stack in the bottom-right corner */}
      <div className="fixed bottom-4 right-4 z-[100] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon = ICONS[t.type]                             // pick the icon
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 40 }}                    // slide in from the right
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}                       // slide out
                transition={{ duration: 0.25 }}
                className={`glass flex items-start gap-3 rounded-xl border p-3 text-sm ${COLORS[t.type]}`}
                role="status"
              >
                <Icon size={18} className="mt-0.5 shrink-0" />
                <p className="flex-1 text-slate-100">{t.message}</p>
                <button onClick={() => remove(t.id)} aria-label="Close" className="text-slate-400 hover:text-white">
                  <X size={16} />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)            // hook to show toasts
