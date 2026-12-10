// Toasts = small pop-up messages ("Saved!", "Something went wrong").
// Usage:  const toast = useToast();  toast.success('Saved');  toast.error('Oops')
import { createContext, useContext, useState, useCallback } from 'react'
import { X } from 'lucide-react'

const ToastContext = createContext(null)                           // shared toast functions

const COLORS = {                                                   // border/text colour per type
  success: 'border-emerald-400/40 text-emerald-300',
  error: 'border-rose-400/40 text-rose-300',
  info: 'border-cyan-400/40 text-cyan-300',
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
        {toasts.map((t) => (
          <div key={t.id} role="status" className={`panel flex items-start gap-3 rounded-xl p-3 text-sm ${COLORS[t.type]}`}>
            <p className="flex-1">{t.message}</p>
            <button onClick={() => remove(t.id)} aria-label="Close" className="text-slate-400 hover:text-white"><X size={16} /></button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)            // hook to show toasts
