import { Gauge } from 'lucide-react'
import { cardPopClass } from '../../constants/ui.js'
import { ProgressRow } from './ProgressRow.jsx'
import { Reveal } from '../shared/Reveal.jsx'

export function PipelineStatus({ statusCounts, total }) {
  return (
    <Reveal
      as="section"
      className={`rounded-[16px] border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5 ${cardPopClass}`}
      direction="left"
    >
      <div className="mb-4 flex items-center gap-3 sm:mb-5">
        <Gauge className="text-teal-600" size={22} />
        <h2 className="text-lg font-black text-[#07183a] sm:text-xl">
          Pipeline status overview
        </h2>
      </div>
      <div className="grid gap-4 sm:gap-5">
        {statusCounts.map((item) => (
          <ProgressRow item={item} key={item.status} total={total} showPercent />
        ))}
      </div>
    </Reveal>
  )
}
