import { useEffect, useMemo, useState } from 'react'
import { Clock3, Gauge, Layers3, Settings, Users } from 'lucide-react'
import { ApplicationList } from './components/applications/ApplicationList.jsx'
import { Dashboard } from './components/dashboard/Dashboard.jsx'
import {
  MobileTopBar,
  ResponsiveNavigation,
} from './components/ResponsiveNavigation.jsx'
import { CompactList } from './components/panels/CompactList.jsx'
import { FocusPanel } from './components/panels/FocusPanel.jsx'
import { GroupedStatusList } from './components/panels/GroupedStatusList.jsx'
import { InsightsPanel } from './components/panels/InsightsPanel.jsx'
import { SettingsPanel } from './components/panels/SettingsPanel.jsx'
import { PipelineStatus } from './components/pipeline/PipelineStatus.jsx'
import {
  blankForm,
  createInitialApplications,
  createStats,
  navItems,
  statuses,
  STORAGE_KEY,
} from './constants/jobTracker.js'
import {
  exportApplicationsCsv,
  printApplicationsReport,
} from './utils/exporters.js'
import {
  getFilteredApplications,
  getSourceInsights,
} from './utils/selectors.js'

function App() {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : createInitialApplications()
  })
  const [form, setForm] = useState(blankForm)
  const [editingId, setEditingId] = useState(null)
  const [filters, setFilters] = useState({
    query: '',
    statusFilter: 'All statuses',
    priorityFilter: 'All priority',
    sortBy: 'Newest first',
  })
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
  }, [applications])

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isSidebarOpen])

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') setIsSidebarOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const stats = useMemo(() => createStats(applications), [applications])

  const statusCounts = useMemo(() => {
    return statuses.map((status) => ({
      status,
      count: applications.filter((application) => application.status === status)
        .length,
    }))
  }, [applications])

  const filteredApplications = useMemo(
    () => getFilteredApplications(applications, filters),
    [applications, filters],
  )

  const interviewApplications = useMemo(
    () =>
      applications.filter(
        (application) => application.status === 'Interview',
      ),
    [applications],
  )

  const followUpApplications = useMemo(() => {
    return [...applications]
      .filter((application) => application.followUpDate)
      .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate))
  }, [applications])

  const sourceInsights = useMemo(
    () => getSourceInsights(applications),
    [applications],
  )

  const nextFollowUp = followUpApplications[0]
  const strongestSource = sourceInsights[0]

  function showSection(section) {
    setActiveSection(section)
    setIsSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.company.trim() || !form.role.trim()) return

    if (editingId) {
      setApplications((current) =>
        current.map((application) =>
          application.id === editingId
            ? {
                ...application,
                ...form,
                company: form.company.trim(),
                role: form.role.trim(),
              }
            : application,
        ),
      )
    } else {
      setApplications((current) => [
        {
          ...form,
          id: crypto.randomUUID(),
          company: form.company.trim(),
          role: form.role.trim(),
        },
        ...current,
      ])
    }

    resetForm()
  }

  function editApplication(application) {
    setForm({
      company: application.company,
      role: application.role,
      status: application.status,
      priority: application.priority,
      location: application.location,
      source: application.source,
      appliedDate: application.appliedDate,
      followUpDate: application.followUpDate,
      notes: application.notes,
    })
    setEditingId(application.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setForm(blankForm)
    setEditingId(null)
  }

  function deleteApplication(id) {
    setApplications((current) =>
      current.filter((application) => application.id !== id),
    )
  }

  function exportCsv() {
    exportApplicationsCsv(applications)
  }

  function exportPdf() {
    printApplicationsReport(applications, stats)
  }

  return (
    <main className="min-h-screen bg-[#f6f9fc] text-[#10213f]">
      <ResponsiveNavigation
        activeSection={activeSection}
        isOpen={isSidebarOpen}
        items={navItems}
        onClose={() => setIsSidebarOpen(false)}
        onSelect={showSection}
      />

      <div className="mx-auto w-full max-w-[1540px] px-3 pb-8 pt-0 sm:px-5 sm:py-4 xl:ml-[276px] xl:max-w-[calc(100vw-276px)] xl:px-8">
        <MobileTopBar
          isOpen={isSidebarOpen}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {activeSection === 'dashboard' && (
          <Dashboard
            editingId={editingId}
            form={form}
            onCancelEdit={resetForm}
            onFormChange={updateField}
            onFormSubmit={handleSubmit}
            onNavigate={showSection}
            stats={stats}
            statusCounts={statusCounts}
            totalApplications={applications.length}
          />
        )}

        {['dashboard', 'applications'].includes(activeSection) && (
          <ApplicationList
            applications={filteredApplications}
            filters={filters}
            onDelete={deleteApplication}
            onEdit={editApplication}
            onExportCsv={exportCsv}
            onExportPdf={exportPdf}
            onFilterChange={updateFilter}
            showExports={activeSection === 'dashboard'}
          />
        )}

        {activeSection === 'pipeline' && (
          <FocusPanel title="Pipeline" icon={Gauge}>
            <PipelineStatus
              statusCounts={statusCounts}
              total={applications.length}
            />
            <GroupedStatusList
              applications={applications}
              onDelete={deleteApplication}
              onEdit={editApplication}
            />
          </FocusPanel>
        )}

        {activeSection === 'interviews' && (
          <FocusPanel title="Interviews" icon={Users}>
            <CompactList
              applications={interviewApplications}
              emptyText="No interview-stage applications yet."
              onDelete={deleteApplication}
              onEdit={editApplication}
            />
          </FocusPanel>
        )}

        {activeSection === 'followups' && (
          <FocusPanel title="Follow-ups" icon={Clock3}>
            <CompactList
              applications={followUpApplications}
              emptyText="No follow-up dates added yet."
              onDelete={deleteApplication}
              onEdit={editApplication}
            />
          </FocusPanel>
        )}

        {activeSection === 'insights' && (
          <FocusPanel title="Insights" icon={Layers3}>
            <InsightsPanel
              nextFollowUp={nextFollowUp}
              sourceInsights={sourceInsights}
              stats={stats}
              strongestSource={strongestSource}
            />
          </FocusPanel>
        )}

        {activeSection === 'settings' && (
          <FocusPanel title="Settings" icon={Settings}>
            <SettingsPanel
              applicationCount={applications.length}
              onExportCsv={exportCsv}
              onExportPdf={exportPdf}
            />
          </FocusPanel>
        )}
      </div>
    </main>
  )
}

export default App
