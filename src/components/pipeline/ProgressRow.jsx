import {
  Bookmark,
  CalendarClock,
  CheckCircle2,
  Circle,
  Send,
  XCircle,
} from 'lucide-react'

const colors = {
  Saved: 'from-teal-500 to-teal-600',
  Applied: 'from-amber-400 to-orange-500',
  Interview: 'from-violet-500 to-violet-600',
  Offer: 'from-slate-300 to-slate-400',
  Rejected: 'from-slate-300 to-slate-400',
}

const icons = {
  Saved: Bookmark,
  Applied: Send,
  Interview: CalendarClock,
  Offer: CheckCircle2,
  Rejected: XCircle,
}

export function ProgressRow({ item, showPercent = false, total }) {
  const width = total === 0 ? 0 : Math.max((item.count / total) * 100, 4)
  const Icon = icons[item.status] || Circle

  return (
    <div className="grid grid-cols-[92px_minmax(0,1fr)_64px] items-center gap-2 sm:grid-cols-[88px_minmax(0,1fr)_auto] sm:gap-3">
      <div className="flex items-center gap-2 text-xs font-black text-[#10213f] sm:text-sm">
        <Icon className="text-teal-600" size={17} />
        {item.status}
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <span
          className={`block h-full rounded-full bg-gradient-to-r ${colors[item.status]}`}
          style={{ width: `${width}%` }}
        />
      </div>
      <div className="flex min-w-0 items-center justify-end gap-2 text-xs font-black sm:min-w-12 sm:text-sm">
        <span>{item.count}</span>
        {showPercent && (
          <span className="rounded-lg bg-teal-50 px-2 py-1 text-xs text-[#334d75]">
            {total === 0 ? 0 : Math.round((item.count / total) * 100)}%
          </span>
        )}
      </div>
    </div>
  )
}
