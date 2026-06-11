import { inputClass, priorities, statuses } from '../../constants/jobTracker.js'
import { cardPopClass } from '../../constants/ui.js'
import { ApplicationToolbar } from '../ApplicationToolbar.jsx'
import { Reveal } from '../shared/Reveal.jsx'
import { OpportunityRow } from './OpportunityRow.jsx'

export function ApplicationList({
  applications,
  filters,
  onDelete,
  onEdit,
  onExportCsv,
  onExportPdf,
  onFilterChange,
  showExports = true,
}) {
  return (
    <Reveal
      as="section"
      className={`mt-3 rounded-none border-0 bg-transparent p-0 shadow-none sm:mt-5 sm:rounded-3xl sm:border sm:border-slate-200 sm:bg-white sm:p-5 sm:shadow-sm xl:p-6 ${cardPopClass}`}
      direction="up"
    >
      <ApplicationToolbar
        inputClass={inputClass}
        onExportCsv={onExportCsv}
        onExportPdf={onExportPdf}
        onPriorityFilterChange={(value) =>
          onFilterChange('priorityFilter', value)
        }
        onQueryChange={(value) => onFilterChange('query', value)}
        onSortByChange={(value) => onFilterChange('sortBy', value)}
        onStatusFilterChange={(value) => onFilterChange('statusFilter', value)}
        priorities={priorities}
        priorityFilter={filters.priorityFilter}
        query={filters.query}
        sortBy={filters.sortBy}
        statusFilter={filters.statusFilter}
        statuses={statuses}
        showExports={showExports}
      />

      <div className="mt-4 grid gap-3">
        {applications.map((application, index) => (
          <Reveal
            delay={index * 55}
            direction={index % 2 === 0 ? 'right' : 'left'}
            key={application.id}
          >
            <OpportunityRow
              application={application}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          </Reveal>
        ))}
      </div>
    </Reveal>
  )
}
