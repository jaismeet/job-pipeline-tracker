import {
  BriefcaseBusiness,
  CalendarClock,
  ChevronRight,
  Clock3,
  Edit3,
  MapPin,
  Trash2,
} from 'lucide-react'
import { priorityStyles, statusStyles } from '../../constants/jobTracker.js'
import { cardPopClass } from '../../constants/ui.js'
import { formatDate } from '../../utils/exporters.js'

export function OpportunityRow({ application, onDelete, onEdit }) {
  return (
    <article className={`grid min-w-0 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm xl:grid-cols-[300px_minmax(0,1fr)_116px_18px] xl:items-center xl:gap-5 xl:px-5 xl:py-4 ${cardPopClass}`}>
      <div className="grid min-w-0 grid-cols-[56px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:gap-4 xl:grid-cols-[56px_minmax(0,1fr)]">
        <CompanyLogo company={application.company} />
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h3 className="min-w-0 break-words text-base font-extrabold leading-tight text-[#07183a] sm:text-lg sm:font-black xl:text-base">
              {application.role}
            </h3>
            <span
              className={`hidden whitespace-nowrap rounded-full px-2.5 py-1 text-[0.68rem] font-black xl:inline-flex ${statusStyles[application.status]}`}
            >
              {application.status}
            </span>
            <span
              className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.68rem] font-extrabold sm:hidden ${priorityStyles[application.priority]}`}
            >
              {application.priority} priority
            </span>
          </div>
          <p className="break-words text-sm font-bold text-[#334d75]">
            {application.company}
          </p>
          <span
            className={`mt-2 hidden w-max whitespace-nowrap rounded-full px-3 py-1.5 text-[0.7rem] font-black xl:inline-flex ${priorityStyles[application.priority]}`}
          >
            {application.priority} priority
          </span>
        </div>
        <span
          className={`hidden whitespace-nowrap rounded-full px-3 py-2 text-xs font-black sm:inline-flex xl:hidden ${priorityStyles[application.priority]}`}
        >
          {application.priority} priority
        </span>
      </div>

      <div className="min-w-0 border-t border-slate-200 pt-3 xl:border-t-0 xl:pt-0">
        <div className="grid min-w-0 gap-2.5 text-sm font-semibold text-[#334d75] sm:gap-3 sm:font-bold xl:grid-cols-4 xl:gap-0 xl:[&>*+*]:border-l xl:[&>*+*]:border-slate-200">
          <Detail
            icon={CalendarClock}
            label="Applied"
            value={formatDate(application.appliedDate)}
          />
          <Detail
            icon={Clock3}
            label="Follow-up"
            value={formatDate(application.followUpDate)}
          />
          <Detail
            icon={MapPin}
            label="Location"
            value={application.location || 'Not added'}
          />
          <Detail
            icon={BriefcaseBusiness}
            label="Source"
            value={application.source || 'Not added'}
          />
          <p className="text-sm font-semibold leading-5 xl:col-span-4 xl:mt-3 xl:border-l-0 xl:px-4 xl:text-xs">
            <span className="font-extrabold text-[#65799b]">Notes: </span>
            {application.notes || 'No notes added.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_1fr_76px] items-center gap-2 sm:grid-cols-[1fr_1fr_92px] sm:gap-3 xl:flex xl:flex-wrap xl:justify-end">
        <span
          className={`inline-flex h-10 items-center justify-center rounded-xl px-3 py-1 text-xs font-extrabold sm:font-black xl:hidden ${statusStyles[application.status]}`}
        >
          {application.status}
        </span>
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-sm font-extrabold text-blue-600 sm:font-black xl:h-9 xl:px-4 xl:text-xs"
          onClick={() => onEdit(application)}
          type="button"
        >
          <Edit3 size={15} />
          Edit
        </button>
        <button
          aria-label={`Delete ${application.company}`}
          className="grid h-10 place-items-center rounded-xl bg-rose-500 px-3 text-white sm:px-4 xl:h-9 xl:w-10 xl:px-0"
          onClick={() => onDelete(application.id)}
          type="button"
        >
          <Trash2 size={16} />
        </button>
        <ChevronRight className="hidden text-slate-400 xl:block" size={19} />
      </div>
    </article>
  )
}

function CompanyLogo({ company }) {
  const letter = company.charAt(0).toUpperCase()

  return (
    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-slate-950 to-teal-700 text-xl font-black text-white shadow-lg shadow-teal-900/20 sm:h-16 sm:w-16 sm:text-2xl xl:h-14 xl:w-14 xl:text-xl">
      {letter}
    </div>
  )
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="grid min-w-0 grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-2 xl:flex xl:items-start xl:px-4">
      <Icon className="mt-0.5 shrink-0 text-[#526b90]" size={17} />
      <p className="text-sm font-extrabold text-[#65799b] xl:text-[0.68rem] xl:font-black xl:text-slate-400">
        {label}
      </p>
      <div className="min-w-0 xl:block">
        <p className="break-words text-right text-[#07183a] xl:text-left xl:text-xs xl:font-black xl:leading-5 xl:text-[#3d5578]">
          {value}
        </p>
      </div>
    </div>
  )
}
