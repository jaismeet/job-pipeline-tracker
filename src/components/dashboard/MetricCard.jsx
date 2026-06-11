import { Reveal } from '../shared/Reveal.jsx'
import { cardPopClass } from '../../constants/ui.js'

const tones = {
  teal: 'bg-teal-50 text-teal-600',
  sky: 'bg-sky-50 text-sky-600',
  violet: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-500',
  emerald: 'bg-emerald-50 text-emerald-600',
}

export function MetricCard({ delay = 0, item }) {
  const Icon = item.icon

  return (
    <Reveal
      as="article"
      className={`flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${cardPopClass}`}
      delay={delay}
      direction="up"
    >
      <span
        className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${tones[item.tone]}`}
      >
        <Icon size={27} />
      </span>
      <div className="min-w-0">
        <p className="break-words text-sm font-bold text-slate-500">
          {item.label}
        </p>
        <strong className="block text-3xl font-black leading-none text-[#10213f]">
          {item.value}
        </strong>
        <span className="text-sm font-semibold text-slate-500">
          {item.helper}
        </span>
      </div>
    </Reveal>
  )
}
