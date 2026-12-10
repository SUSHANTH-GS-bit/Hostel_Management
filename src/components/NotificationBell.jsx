// Bell icon in the top bar. Shows the unread count and updates LIVE
// (Supabase Realtime) when a new notification arrives.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Bell } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useToast } from '../contexts/ToastContext'
import { useFetch } from '../hooks/useFetch'
import { useRealtime } from '../hooks/useRealtime'
import { listNotifications, markNotificationRead, markAllNotificationsRead } from '../services/communicationService'
import { timeAgo } from '../utils/format'

export default function NotificationBell() {
  const { profile } = useAuth()                                  // logged-in user
  const toast = useToast()                                       // pop-up messages
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)                        // dropdown open?
  const { data, reload } = useFetch(() => listNotifications(profile.id, 10), [profile.id]) // latest 10
  const items = data || []
  const unread = items.filter((n) => !n.is_read).length         // how many are unread

  // Live updates: a new row in "notifications" for me → toast + reload the list.
  useRealtime('notifications', (payload) => {
    if (payload.eventType === 'INSERT') toast.info(payload.new.title + ': ' + payload.new.message)
    reload(true)                                                 // quiet reload
  }, `user_id=eq.${profile.id}`)

  const openItem = async (n) => {                                // click a notification
    if (!n.is_read) await markNotificationRead(n.id)             // mark it read
    setOpen(false)
    reload(true)
    if (n.link) navigate(n.link.replace(/^\/(student|warden|admin)/, `/${profile.role}`)) // go to related page
  }

  const markAll = async () => {                                  // "Mark all read" button
    await markAllNotificationsRead(profile.id)
    reload(true)
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} aria-label={`Notifications (${unread} unread)`}
        className="relative rounded-xl p-2 text-slate-300 hover:bg-white/5 hover:text-white">
        <Bell size={20} />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-400 px-1 text-[10px] font-bold text-navy-950">
            {unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
              <p className="font-semibold text-white">Notifications</p>
              {unread > 0 && <button onClick={markAll} className="text-xs text-brand-300 hover:underline">Mark all read</button>}
            </div>
            <div className="max-h-80 overflow-y-auto">
              {items.length === 0 && <p className="p-6 text-center text-sm text-slate-400">You're all caught up.</p>}
              {items.map((n) => (
                <button key={n.id} onClick={() => openItem(n)}
                  className={`block w-full border-b border-white/5 px-4 py-3 text-left hover:bg-white/5 ${n.is_read ? 'opacity-60' : ''}`}>
                  <p className="text-sm font-medium text-white">{!n.is_read && <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-brand-400" />}{n.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{n.message}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{timeAgo(n.created_at)}</p>
                </button>
              ))}
            </div>
            <button onClick={() => { setOpen(false); navigate(`/${profile.role}/notifications`) }}
              className="block w-full py-2.5 text-center text-sm text-brand-300 hover:bg-white/5">View all</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
