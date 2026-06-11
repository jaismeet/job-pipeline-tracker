import { BriefcaseBusiness, Clock3, Gauge, Layers3, Plus } from 'lucide-react'
import { cardPopClass } from '../../constants/ui.js'
import { ProgressRow } from '../pipeline/ProgressRow.jsx'
import { Reveal } from '../shared/Reveal.jsx'

const actionMap = {
  'Track roles': 'applications',
  'Follow-ups': 'followups',
  Insights: 'insights',
  Pipeline: 'pipeline',
}

const heroActions = [
  { label: 'Track roles', icon: Plus },
  { label: 'Follow-ups', icon: Clock3 },
  { label: 'Insights', icon: Gauge },
  { label: 'Pipeline', icon: Layers3 },
]

export function DashboardHero({ onNavigate, stats, statusCounts }) {
  return (
    <Reveal
      as="section"
      className={`overflow-hidden rounded-2xl bg-[#06153c] p-3 shadow-xl shadow-blue-950/10 sm:rounded-3xl sm:p-7 ${cardPopClass}`}
      direction="up"
    >
      <div className="relative grid min-h-[300px] min-w-0 gap-4 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_25%_20%,rgba(2,132,199,0.45),transparent_28%),linear-gradient(135deg,#072037,#05134b_65%,#071169)] p-4 text-white sm:min-h-0 sm:gap-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.72fr)]">
        <WaveLines />
        <Reveal className="relative z-10 flex h-full min-w-0 flex-col justify-center sm:block" direction="right">
          <div className="mb-5 inline-flex w-max rounded-full bg-teal-500/25 px-3 py-1.5 text-[0.68rem] font-extrabold text-teal-200 sm:mb-5 sm:px-4 sm:py-2 sm:text-sm sm:font-black">
            APPLICATION COMMAND CENTER
          </div>
          <h2 className="max-w-[230px] text-[2.15rem] font-extrabold leading-[1.02] text-white sm:max-w-none sm:text-5xl sm:font-black xl:text-6xl">
            JobFlow Tracker
          </h2>
          <p className="mt-3 max-w-[260px] text-[0.82rem] font-medium leading-6 text-white/90 sm:mt-5 sm:max-w-2xl sm:text-base sm:font-semibold sm:leading-8">
            A polished job application command center to manage opportunities,
            interviews, follow-ups, and notes so you land your next role with
            confidence.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
            {heroActions.map((item) => {
              const Icon = item.icon

              return (
                <button
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-2 py-2 text-[0.72rem] font-bold leading-tight text-white shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15 sm:h-auto sm:gap-3 sm:px-4 sm:py-3 sm:text-sm sm:font-black"
                  key={item.label}
                  onClick={() => onNavigate(actionMap[item.label])}
                  type="button"
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <PipelinePreview stats={stats} statusCounts={statusCounts} />
      </div>
    </Reveal>
  )
}

function PipelinePreview({ stats, statusCounts }) {
  return (
    <Reveal
      className={`relative z-10 hidden rounded-2xl bg-white p-3 text-[#10213f] shadow-2xl sm:p-6 lg:block ${cardPopClass}`}
      delay={120}
      direction="left"
    >
      <div className="mb-3 flex items-center justify-between gap-4 sm:mb-5">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="text-teal-600" size={18} />
          <h3 className="text-base font-black sm:text-lg xl:text-xl">
            Application pipeline
          </h3>
        </div>
        <span className="rounded-xl bg-teal-50 p-2 text-teal-600 sm:p-3">
          <BriefcaseBusiness size={18} />
        </span>
      </div>

      <div className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-3 sm:gap-3">
        {stats.slice(0, 3).map((item) => {
          const Icon = item.icon
          return (
            <div
              className={`min-w-0 rounded-xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4 ${cardPopClass}`}
              key={item.label}
            >
              <Icon className="mb-2 text-teal-600 sm:mb-5" size={15} />
              <strong className="block text-xl font-black leading-none sm:text-2xl xl:text-3xl">
                {item.value}
              </strong>
              <span className="mt-1 block break-words text-[0.58rem] font-bold leading-tight text-slate-500 sm:mt-2 sm:text-xs">
                {item.label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-5 hidden gap-3 sm:grid">
        {statusCounts.slice(0, 3).map((item) => (
          <ProgressRow item={item} key={item.status} total={stats[0].value} />
        ))}
      </div>
    </Reveal>
  )
}

function WaveLines() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-50">
      <div className="absolute left-[26%] top-[20%] h-48 w-[70%] rounded-full border border-cyan-400/20" />
      <div className="absolute left-[30%] top-[24%] h-48 w-[70%] rounded-full border border-cyan-400/20" />
      <div className="absolute left-[34%] top-[28%] h-48 w-[70%] rounded-full border border-cyan-400/20" />
      <div className="absolute left-[38%] top-[32%] h-48 w-[70%] rounded-full border border-cyan-400/20" />
    </div>
  )
}
