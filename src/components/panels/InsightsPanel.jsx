import { formatDate } from '../../utils/exporters.js'
import { cardPopClass } from '../../constants/ui.js'
import { Reveal } from '../shared/Reveal.jsx'

export function InsightsPanel({ nextFollowUp, sourceInsights, stats, strongestSource }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <InsightCard
        delay={0}
        helper={`${strongestSource?.count || 0} applications`}
        label="Best source"
        value={strongestSource?.source || 'Not available'}
      />
      <InsightCard
        delay={80}
        helper={nextFollowUp ? formatDate(nextFollowUp.followUpDate) : 'Add dates to track'}
        label="Next follow-up"
        value={nextFollowUp?.company || 'Not scheduled'}
      />
      <InsightCard
        delay={160}
        helper="Applications currently in interview stage"
        label="Conversion signal"
        value={`${stats.find((item) => item.label === 'Interviews')?.value || 0} interviews`}
      />

      <Reveal
        as="section"
        className={`rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-3 ${cardPopClass}`}
        delay={220}
        direction="up"
      >
        <h3 className="mb-4 text-lg font-black text-[#10213f]">
          Source performance
        </h3>
        <div className="grid gap-3">
          {sourceInsights.map((item, index) => (
            <Reveal
              className="grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:items-center sm:gap-3"
              delay={index * 55}
              direction="left"
              key={item.source}
            >
              <span className="break-words text-sm font-black text-[#244064]">
                {item.source}
              </span>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-600"
                  style={{
                    width: `${Math.max((item.count / Math.max(sourceInsights[0]?.count || 1, 1)) * 100, 8)}%`,
                  }}
                />
              </div>
              <strong className="text-sm">{item.count}</strong>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </div>
  )
}

function InsightCard({ delay, helper, label, value }) {
  return (
    <Reveal
      as="article"
      className={`rounded-2xl border border-slate-200 bg-slate-50 p-5 ${cardPopClass}`}
      delay={delay}
      direction="up"
    >
      <p className="text-sm font-black text-teal-700">{label}</p>
      <strong className="mt-2 block text-2xl font-black text-[#10213f]">
        {value}
      </strong>
      <span className="mt-2 block text-sm font-semibold text-slate-500">
        {helper}
      </span>
    </Reveal>
  )
}
