import { statuses } from '../../constants/jobTracker.js'
import { cardPopClass } from '../../constants/ui.js'
import { OpportunityRow } from '../applications/OpportunityRow.jsx'
import { Reveal } from '../shared/Reveal.jsx'

export function GroupedStatusList({ applications, onDelete, onEdit }) {
  return (
    <div className="grid gap-4">
      {statuses.map((status, index) => {
        const items = applications.filter(
          (application) => application.status === status,
        )

        return (
          <Reveal
            as="section"
            className={`rounded-2xl border border-slate-200 bg-slate-50 p-4 ${cardPopClass}`}
            delay={index * 70}
            direction={index % 2 === 0 ? 'right' : 'left'}
            key={status}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-black text-[#10213f]">{status}</h3>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-500">
                {items.length}
              </span>
            </div>
            <div className="grid gap-3">
              {items.map((application) => (
                <OpportunityRow
                  application={application}
                  key={application.id}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))}
              {items.length === 0 && (
                <p className="rounded-xl bg-white p-4 text-sm font-bold text-slate-500">
                  No applications in this stage.
                </p>
              )}
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
