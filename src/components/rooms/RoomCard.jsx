// One room in the Room Explorer: number, type, free beds, facilities.
import { BedDouble, Layers } from 'lucide-react'
import { Badge } from '../ui/Feedback'
import { titleCase } from '../../utils/format'

export default function RoomCard({ room, action }) {
  const free = room.capacity - room.occupied                   // empty beds
  const percent = Math.round((room.occupied / room.capacity) * 100) // how full (0–100)
  const status = room.status === 'maintenance' ? 'maintenance' : free === 0 ? 'full' : 'available'

  return (
    <div className="card flex flex-col p-5">
      {/* Top row: number + status */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-xl font-bold text-white">{room.room_number}</p>
          <p className="text-xs text-slate-400">{room.hostel?.name}</p>
        </div>
        <Badge status={status}>{status === 'available' ? `${free} free` : titleCase(status)}</Badge>
      </div>

      {/* Type + floor */}
      <div className="mt-4 flex gap-4 text-sm text-slate-300">
        <span className="flex items-center gap-1.5"><BedDouble size={15} className="text-brand-300" />{titleCase(room.room_type)} · {room.capacity} beds</span>
        <span className="flex items-center gap-1.5"><Layers size={15} className="text-brand-300" />Floor {room.floor}</span>
      </div>

      {/* Occupancy bar */}
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-slate-400">
          <span>Occupancy</span><span>{room.occupied}/{room.capacity}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/5">
          <div className="h-full rounded-full bg-brand-400" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {/* Facilities */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {room.facilities.map((f) => <span key={f} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-slate-400">{f}</span>)}
      </div>

      {action && <div className="mt-5 pt-1">{action}</div>}
    </div>
  )
}
