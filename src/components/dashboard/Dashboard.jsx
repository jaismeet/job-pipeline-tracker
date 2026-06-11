import { ApplicationForm } from '../forms/ApplicationForm.jsx'
import { PipelineStatus } from '../pipeline/PipelineStatus.jsx'
import { DashboardHero } from './DashboardHero.jsx'
import { MetricCard } from './MetricCard.jsx'
import {
  MobileMetricList,
  MobilePipelineSummary,
} from './MobileDashboardCards.jsx'

export function Dashboard({
  editingId,
  form,
  onCancelEdit,
  onFormChange,
  onFormSubmit,
  onNavigate,
  stats,
  statusCounts,
  totalApplications,
}) {
  return (
    <>
      <DashboardHero
        onNavigate={onNavigate}
        stats={stats}
        statusCounts={statusCounts}
      />
      <MobilePipelineSummary stats={stats} />

      <MobileMetricList stats={stats} />

      <section className="mt-5 hidden grid-cols-1 gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((item, index) => (
          <MetricCard delay={index * 70} item={item} key={item.label} />
        ))}
      </section>

      <section className="mt-3 grid gap-3 sm:mt-5 sm:gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <ApplicationForm
          editingId={editingId}
          form={form}
          onCancel={onCancelEdit}
          onChange={onFormChange}
          onSubmit={onFormSubmit}
        />
        <PipelineStatus statusCounts={statusCounts} total={totalApplications} />
      </section>
    </>
  )
}
