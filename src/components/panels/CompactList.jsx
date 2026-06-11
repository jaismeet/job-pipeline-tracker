import { OpportunityRow } from '../applications/OpportunityRow.jsx'
import { Reveal } from '../shared/Reveal.jsx'

export function CompactList({ applications, emptyText, onDelete, onEdit }) {
  if (applications.length === 0) {
    return (
      <Reveal
        className="rounded-2xl bg-slate-50 p-6 text-sm font-bold text-slate-500"
        direction="up"
      >
        {emptyText}
      </Reveal>
    )
  }

  return (
    <div className="grid gap-3">
      {applications.map((application, index) => (
        <Reveal
          delay={index * 65}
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
  )
}
