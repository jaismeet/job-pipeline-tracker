import { BriefcaseBusiness, ChevronRight } from 'lucide-react'
import { cardPopClass } from '../../constants/ui.js'
import { Reveal } from '../shared/Reveal.jsx'

const toneStyles = {
  teal: 'bg-teal-50 text-teal-600',
  sky: 'bg-sky-50 text-blue-600',
  violet: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-500',
  emerald: 'bg-emerald-50 text-emerald-600',
}

export function MobilePipelineSummary({ stats }) {
  return (
    <Reveal
      as="section"
      className={`mt-3 rounded-[16px] border border-slate-200 bg-white p-4 shadow-sm sm:hidden ${cardPopClass}`}
      direction="up"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="text-teal-600" size={21} />
          <h2 className="text-base font-extrabold text-[#07183a]">
            Application pipeline
          </h2>
        </div>
        <ChevronRight className="text-[#10213f]" size={22} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        {stats.slice(0, 3).map((item) => {
          const Icon = item.icon

          return (
            <article
              className={`min-w-0 rounded-[12px] border border-slate-200 bg-white p-3 ${cardPopClass}`}
              key={item.label}
            >
              <Icon
                className={item.tone === 'violet' ? 'text-violet-600' : 'text-teal-600'}
                size={21}
              />
              <strong className="mt-3 block text-xl font-extrabold leading-none text-[#07183a]">
                {item.value}
              </strong>
              <span className="mt-1 block text-[0.68rem] font-semibold leading-tight text-[#526b90]">
                {item.label}
              </span>
            </article>
          )
        })}
      </div>
    </Reveal>
  )
}

export function MobileMetricList({ stats }) {
  return (
    <Reveal
      as="section"
      className={`mt-3 overflow-hidden rounded-[16px] border border-slate-200 bg-white px-4 py-2 shadow-sm sm:hidden ${cardPopClass}`}
      direction="up"
    >
      {stats.map((item, index) => {
        const Icon = item.icon

        return (
          <button
            className={`grid w-full grid-cols-[46px_minmax(0,1fr)_auto_18px] items-center gap-3 py-3 text-left ${
              index === stats.length - 1 ? '' : 'border-b border-slate-100'
            }`}
            key={item.label}
            type="button"
          >
            <span
              className={`grid h-10 w-10 place-items-center rounded-full ${
                toneStyles[item.tone] || toneStyles.teal
              }`}
            >
              <Icon size={22} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-extrabold text-[#334d75]">
                {item.label}
              </span>
              <span className="block truncate text-xs font-medium text-[#65799b]">
                {item.helper}
              </span>
            </span>
            <strong className="text-2xl font-extrabold leading-none text-[#07183a]">
              {item.value}
            </strong>
            <ChevronRight className="text-[#334d75]" size={18} />
          </button>
        )
      })}
    </Reveal>
  )
}
