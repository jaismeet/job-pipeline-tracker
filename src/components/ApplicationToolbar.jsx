import { BriefcaseBusiness, Download, FileText, Search } from 'lucide-react'

export function ApplicationToolbar({
  inputClass,
  onExportCsv,
  onExportPdf,
  onPriorityFilterChange,
  onQueryChange,
  onSortByChange,
  onStatusFilterChange,
  priorities,
  priorityFilter,
  query,
  showExports = true,
  sortBy,
  statusFilter,
  statuses,
}) {
  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <BriefcaseBusiness className="shrink-0 text-teal-600" size={22} />
          <h2 className="truncate text-base font-extrabold text-[#07183a] sm:text-xl sm:font-black xl:text-lg">
            Saved opportunities
          </h2>
        </div>
        {showExports && (
        <div className="grid grid-cols-2 gap-3 lg:flex lg:flex-wrap lg:gap-2">
          <button
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-50 px-4 py-3 text-xs font-black text-teal-700 transition hover:-translate-y-0.5 hover:bg-teal-100"
            onClick={onExportCsv}
            type="button"
          >
            <Download size={15} />
            Export CSV
          </button>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-50 px-4 py-3 text-xs font-black text-violet-700 transition hover:-translate-y-0.5 hover:bg-violet-100"
            onClick={onExportPdf}
            type="button"
          >
            <FileText size={15} />
            Export PDF
          </button>
        </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3 sm:mt-4 xl:grid-cols-[minmax(260px,1fr)_190px_190px_190px]">
        <label className="relative col-span-3 xl:col-span-1">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            aria-label="Search applications"
            className={`${inputClass} pl-11`}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search companies or roles..."
            value={query}
          />
        </label>
        <select
          aria-label="Filter by status"
          className={`${inputClass} px-2 text-[0.68rem] font-semibold sm:px-4 sm:text-sm`}
          onChange={(event) => onStatusFilterChange(event.target.value)}
          value={statusFilter}
        >
          <option>All statuses</option>
          {statuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
        <select
          aria-label="Filter by priority"
          className={`${inputClass} px-2 text-[0.68rem] font-semibold sm:px-4 sm:text-sm`}
          onChange={(event) => onPriorityFilterChange(event.target.value)}
          value={priorityFilter}
        >
          <option>All priority</option>
          {priorities.map((priority) => (
            <option key={priority}>{priority}</option>
          ))}
        </select>
        <select
          aria-label="Sort applications"
          className={`${inputClass} px-2 text-[0.68rem] font-semibold sm:px-4 sm:text-sm`}
          onChange={(event) => onSortByChange(event.target.value)}
          value={sortBy}
        >
          <option>Newest first</option>
          <option>Follow-up</option>
          <option>Company</option>
        </select>
      </div>
    </>
  )
}
