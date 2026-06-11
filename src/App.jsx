import { useEffect, useMemo, useState } from 'react'
import {
  Bookmark,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock3,
  Download,
  Edit3,
  FileText,
  Gauge,
  Home,
  Layers3,
  MapPin,
  Plus,
  Search,
  Send,
  Settings,
  Star,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react'

const STORAGE_KEY = 'jobflow-applications'

const initialApplications = [
  {
    id: crypto.randomUUID(),
    company: 'DataBridge AI',
    role: 'AI Product Intern',
    status: 'Saved',
    priority: 'High',
    location: 'Bengaluru, India',
    source: 'Referral',
    appliedDate: '2026-06-10',
    followUpDate: '2026-06-12',
    notes: 'Customize resume around LangChain chatbot and semantic search skills.',
  },
  {
    id: crypto.randomUUID(),
    company: 'CloudPeak Systems',
    role: 'Frontend Developer',
    status: 'Applied',
    priority: 'High',
    location: 'Noida, India',
    source: 'Company careers',
    appliedDate: '2026-06-06',
    followUpDate: '2026-06-16',
    notes: 'Strong React and UI skills. Prepare for system design round.',
  },
  {
    id: crypto.randomUUID(),
    company: 'GreenByte Solutions',
    role: 'Software Engineer',
    status: 'Interview',
    priority: 'High',
    location: 'Hyderabad, India',
    source: 'LinkedIn',
    appliedDate: '2026-05-28',
    followUpDate: '2026-06-03',
    notes: 'Two technical rounds plus HR. Focus on DSA and project explanation.',
  },
]

const blankForm = {
  company: '',
  role: '',
  status: 'Applied',
  priority: 'High',
  location: '',
  source: '',
  appliedDate: new Date().toISOString().slice(0, 10),
  followUpDate: '',
  notes: '',
}

const statuses = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']
const priorities = ['High', 'Medium', 'Low']
const sources = ['LinkedIn', 'Referral', 'Company careers', 'Naukri', 'Other']

const inputClass =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100'

const statusStyles = {
  Saved: 'bg-violet-100 text-violet-700',
  Applied: 'bg-sky-100 text-sky-700',
  Interview: 'bg-teal-100 text-teal-700',
  Offer: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-rose-100 text-rose-700',
}

const priorityStyles = {
  High: 'bg-rose-100 text-rose-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-emerald-100 text-emerald-700',
}

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: Home },
  { key: 'applications', label: 'Applications', icon: BriefcaseBusiness },
  { key: 'pipeline', label: 'Pipeline', icon: Gauge },
  { key: 'interviews', label: 'Interviews', icon: Users },
  { key: 'followups', label: 'Follow-ups', icon: Clock3 },
  { key: 'insights', label: 'Insights', icon: Layers3 },
  { key: 'settings', label: 'Settings', icon: Settings },
]

function App() {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialApplications
  })
  const [form, setForm] = useState(blankForm)
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [priorityFilter, setPriorityFilter] = useState('All priority')
  const [sortBy, setSortBy] = useState('Newest first')
  const [activeSection, setActiveSection] = useState('dashboard')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
  }, [applications])

  const stats = useMemo(() => {
    const active = applications.filter(
      (application) => !['Rejected', 'Offer'].includes(application.status),
    ).length
    const interviews = applications.filter(
      (application) => application.status === 'Interview',
    ).length
    const highPriority = applications.filter(
      (application) => application.priority === 'High',
    ).length
    const offers = applications.filter(
      (application) => application.status === 'Offer',
    ).length

    return [
      {
        label: 'Total applications',
        value: applications.length,
        helper: 'All time',
        icon: BriefcaseBusiness,
        tone: 'teal',
      },
      {
        label: 'Active pipeline',
        value: active,
        helper: 'In progress',
        icon: BriefcaseBusiness,
        tone: 'sky',
      },
      {
        label: 'Interviews',
        value: interviews,
        helper: 'Scheduled',
        icon: CalendarClock,
        tone: 'violet',
      },
      {
        label: 'High priority',
        value: highPriority,
        helper: 'Needs attention',
        icon: Star,
        tone: 'amber',
      },
      {
        label: 'Offers',
        value: offers,
        helper: 'Received',
        icon: CheckCircle2,
        tone: 'emerald',
      },
    ]
  }, [applications])

  const statusCounts = useMemo(() => {
    return statuses.map((status) => ({
      status,
      count: applications.filter((application) => application.status === status)
        .length,
    }))
  }, [applications])

  const filteredApplications = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return applications
      .filter((application) => {
        const matchesQuery = [
          application.company,
          application.role,
          application.location,
          application.source,
          application.notes,
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
        const matchesStatus =
          statusFilter === 'All statuses' || application.status === statusFilter
        const matchesPriority =
          priorityFilter === 'All priority' ||
          application.priority === priorityFilter

        return matchesQuery && matchesStatus && matchesPriority
      })
      .sort((a, b) => {
        if (sortBy === 'Company') return a.company.localeCompare(b.company)
        if (sortBy === 'Follow-up') {
          return (a.followUpDate || '9999-12-31').localeCompare(
            b.followUpDate || '9999-12-31',
          )
        }
        return b.appliedDate.localeCompare(a.appliedDate)
      })
  }, [applications, priorityFilter, query, sortBy, statusFilter])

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

  const sourceInsights = useMemo(() => {
    const counts = applications.reduce((acc, application) => {
      const source = application.source || 'Not added'
      acc[source] = (acc[source] || 0) + 1
      return acc
    }, {})

    return Object.entries(counts)
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count)
  }, [applications])

  const nextFollowUp = followUpApplications[0]
  const strongestSource = sourceInsights[0]

  function showSection(section) {
    setActiveSection(section)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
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

    setForm(blankForm)
    setEditingId(null)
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

  function deleteApplication(id) {
    setApplications((current) =>
      current.filter((application) => application.id !== id),
    )
  }

  function exportCsv() {
    const headers = [
      'Company',
      'Role',
      'Status',
      'Priority',
      'Location',
      'Source',
      'Applied Date',
      'Follow-up Date',
      'Notes',
    ]
    const rows = applications.map((application) =>
      [
        application.company,
        application.role,
        application.status,
        application.priority,
        application.location,
        application.source,
        application.appliedDate,
        application.followUpDate,
        application.notes,
      ].map(csvCell),
    )

    downloadFile(
      'jobflow-applications.csv',
      [headers.map(csvCell), ...rows].map((row) => row.join(',')).join('\n'),
      'text/csv',
    )
  }

  function exportPdf() {
    const reportRows = applications
      .map(
        (application) => `
          <tr>
            <td><strong>${escapeHtml(application.company)}</strong><span>${escapeHtml(application.role)}</span></td>
            <td>${escapeHtml(application.status)}</td>
            <td>${escapeHtml(formatDate(application.followUpDate))}</td>
            <td>${escapeHtml(application.notes || 'No notes added')}</td>
          </tr>
        `,
      )
      .join('')
    const report = window.open('', '_blank')
    if (!report) return

    report.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>JobFlow Tracker Report</title>
          <style>
            body { margin: 0; padding: 32px; color: #0f172a; font-family: Arial, sans-serif; }
            header { border-bottom: 2px solid #0f766e; margin-bottom: 24px; padding-bottom: 16px; }
            h1 { margin: 0 0 8px; font-size: 28px; }
            p { margin: 0; color: #475569; }
            .summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
            .summary div { border: 1px solid #dbe4ea; border-radius: 10px; padding: 12px; }
            .summary span { display: block; color: #64748b; font-size: 12px; font-weight: 700; }
            .summary strong { display: block; margin-top: 8px; font-size: 24px; }
            table { width: 100%; border-collapse: collapse; font-size: 13px; }
            th { background: #f0fdfa; color: #115e59; text-align: left; }
            th, td { border: 1px solid #dbe4ea; padding: 10px; vertical-align: top; }
            td span { display: block; color: #64748b; margin-top: 4px; }
          </style>
        </head>
        <body>
          <header>
            <h1>JobFlow Tracker Summary</h1>
            <p>Company list with follow-up dates, notes, and current status.</p>
          </header>
          <section class="summary">
            ${stats
              .slice(0, 4)
              .map(
                (item) =>
                  `<div><span>${escapeHtml(item.label)}</span><strong>${item.value}</strong></div>`,
              )
              .join('')}
          </section>
          <table>
            <thead>
              <tr><th>Company / Role</th><th>Status</th><th>Follow-up</th><th>Notes</th></tr>
            </thead>
            <tbody>${reportRows}</tbody>
          </table>
        </body>
      </html>
    `)
    report.document.close()
    report.focus()
    report.print()
  }

  return (
    <main className="min-h-screen bg-[#f6f9fc] text-[#10213f]">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[276px] border-r border-slate-200 bg-white xl:flex xl:flex-col">
        <div className="flex items-center gap-3 px-7 py-8">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-700 text-white shadow-lg shadow-teal-600/25">
            <Layers3 size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black leading-none text-[#071a3a]">
              JobFlow
            </h1>
            <p className="text-xl font-extrabold leading-none text-teal-500">
              Tracker
            </p>
          </div>
        </div>

        <nav className="grid gap-3 px-5">
          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                className={`flex items-center gap-4 rounded-xl px-4 py-4 text-sm font-black transition ${
                  activeSection === item.key
                    ? 'bg-teal-50 text-teal-700 shadow-sm'
                    : 'text-[#244064] hover:bg-slate-50'
                }`}
                key={item.label}
                onClick={() => showSection(item.key)}
                type="button"
              >
                <Icon size={19} />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-slate-100 p-6">
          <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-5">
            <Layers3 className="mb-4 text-sky-500" size={34} />
            <h2 className="text-base font-black text-[#10213f]">
              Stay organized.
            </h2>
            <h2 className="text-base font-black text-[#10213f]">
              Land your next role.
            </h2>
            <p className="mt-4 text-sm font-medium leading-6 text-slate-500">
              Track every opportunity and move forward with clarity.
            </p>
            <button
              className="mt-5 w-full rounded-xl bg-teal-50 px-4 py-3 text-sm font-black text-teal-700"
              onClick={() => showSection('insights')}
              type="button"
            >
              View insights
            </button>
          </div>
        </div>
      </aside>

      <div className="mx-auto max-w-[1540px] px-3 py-4 sm:px-5 xl:ml-[276px] xl:px-8">
        <MobileHeader />
        <MobileSectionNav
          activeSection={activeSection}
          items={navItems}
          onSelect={showSection}
        />

        {activeSection === 'dashboard' && (
          <>
        <section className="overflow-hidden rounded-2xl bg-[#06153c] p-3 shadow-xl shadow-blue-950/10 sm:rounded-3xl sm:p-7">
          <div className="relative grid gap-4 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_25%_20%,rgba(2,132,199,0.55),transparent_28%),linear-gradient(135deg,#072037,#05134b_65%,#071169)] p-4 text-white sm:gap-5 sm:p-8 lg:grid-cols-[1fr_0.76fr]">
            <WaveLines />
            <div className="relative z-10">
              <div className="mb-3 inline-flex rounded-full bg-teal-500/20 px-3 py-1.5 text-xs font-black text-teal-200 sm:mb-5 sm:px-4 sm:py-2 sm:text-sm">
                APPLICATION COMMAND CENTER
              </div>
              <h2 className="text-3xl font-black leading-none text-white sm:text-6xl">
                JobFlow Tracker
              </h2>
              <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-white/90 sm:mt-5 sm:text-base sm:leading-8">
                A polished job application command center to manage
                opportunities, interviews, follow-ups, and notes so you land
                your next role with confidence.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
                {[
                  { label: 'Track roles', icon: Plus },
                  { label: 'Follow-ups', icon: Clock3 },
                  { label: 'Insights', icon: Gauge },
                  { label: 'Pipeline', icon: Layers3 },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-black text-white shadow-sm backdrop-blur transition hover:bg-white/10 sm:gap-3 sm:px-4 sm:py-3 sm:text-sm"
                      key={item.label}
                      onClick={() => {
                        const map = {
                          'Track roles': 'applications',
                          'Follow-ups': 'followups',
                          Insights: 'insights',
                          Pipeline: 'pipeline',
                        }
                        showSection(map[item.label])
                      }}
                      type="button"
                    >
                      <Icon size={19} />
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <PipelinePreview stats={stats} statusCounts={statusCounts} />
          </div>
        </section>

        <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {stats.map((item) => (
            <MetricCard item={item} key={item.label} />
          ))}
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <ApplicationForm
            editingId={editingId}
            form={form}
            onChange={updateField}
            onSubmit={handleSubmit}
            onCancel={() => {
              setForm(blankForm)
              setEditingId(null)
            }}
          />
          <PipelineStatus statusCounts={statusCounts} total={applications.length} />
        </section>
          </>
        )}

        {['dashboard', 'applications'].includes(activeSection) && (
        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="text-teal-600" size={22} />
              <h2 className="text-xl font-black text-[#10213f]">
                Saved opportunities
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                className="inline-flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-3 text-xs font-black text-teal-700 transition hover:bg-teal-100"
                onClick={exportCsv}
                type="button"
              >
                <Download size={15} />
                Export CSV
              </button>
              <button
                className="inline-flex items-center gap-2 rounded-xl bg-violet-50 px-4 py-3 text-xs font-black text-violet-700 transition hover:bg-violet-100"
                onClick={exportPdf}
                type="button"
              >
                <FileText size={15} />
                Export PDF
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_190px_190px_190px]">
            <label className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                className={`${inputClass} pl-11`}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search companies or roles..."
                aria-label="Search applications"
              />
            </label>
            <select
              className={inputClass}
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
            >
              <option>All statuses</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            <select
              className={inputClass}
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              aria-label="Filter by priority"
            >
              <option>All priority</option>
              {priorities.map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>
            <select
              className={inputClass}
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort applications"
            >
              <option>Newest first</option>
              <option>Follow-up</option>
              <option>Company</option>
            </select>
          </div>

          <div className="mt-4 grid gap-3">
            {filteredApplications.map((application) => (
              <OpportunityRow
                application={application}
                key={application.id}
                onDelete={deleteApplication}
                onEdit={editApplication}
              />
            ))}
          </div>
        </section>
        )}

        {activeSection === 'pipeline' && (
          <FocusPanel title="Pipeline" icon={Gauge}>
            <PipelineStatus statusCounts={statusCounts} total={applications.length} />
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

function MobileHeader() {
  return (
    <div className="mb-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm xl:hidden">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-700 text-white">
        <Layers3 size={21} />
      </div>
      <div>
        <p className="text-lg font-black leading-none text-[#071a3a]">JobFlow</p>
        <p className="text-sm font-black leading-none text-teal-500">Tracker</p>
      </div>
    </div>
  )
}

function MobileSectionNav({ activeSection, items, onSelect }) {
  return (
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1 xl:hidden">
      {items.map((item) => {
        const Icon = item.icon

        return (
          <button
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-xs font-black ${
              activeSection === item.key
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
                : 'bg-white text-[#244064] shadow-sm'
            }`}
            key={item.key}
            onClick={() => onSelect(item.key)}
            type="button"
          >
            <Icon size={16} />
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

function FocusPanel({ children, icon: Icon, title }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5">
      <div className="mb-5 flex items-center gap-3">
        <Icon className="text-teal-600" size={24} />
        <h2 className="text-2xl font-black text-[#10213f]">{title}</h2>
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  )
}

function GroupedStatusList({ applications, onDelete, onEdit }) {
  return (
    <div className="grid gap-4">
      {statuses.map((status) => {
        const items = applications.filter(
          (application) => application.status === status,
        )

        return (
          <section
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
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
          </section>
        )
      })}
    </div>
  )
}

function CompactList({ applications, emptyText, onDelete, onEdit }) {
  if (applications.length === 0) {
    return (
      <p className="rounded-2xl bg-slate-50 p-6 text-sm font-bold text-slate-500">
        {emptyText}
      </p>
    )
  }

  return (
    <div className="grid gap-3">
      {applications.map((application) => (
        <OpportunityRow
          application={application}
          key={application.id}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}

function InsightsPanel({ nextFollowUp, sourceInsights, stats, strongestSource }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <InsightCard
        label="Best source"
        value={strongestSource?.source || 'Not available'}
        helper={`${strongestSource?.count || 0} applications`}
      />
      <InsightCard
        label="Next follow-up"
        value={nextFollowUp?.company || 'Not scheduled'}
        helper={nextFollowUp ? formatDate(nextFollowUp.followUpDate) : 'Add dates to track'}
      />
      <InsightCard
        label="Conversion signal"
        value={`${stats.find((item) => item.label === 'Interviews')?.value || 0} interviews`}
        helper="Applications currently in interview stage"
      />

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-3">
        <h3 className="mb-4 text-lg font-black text-[#10213f]">
          Source performance
        </h3>
        <div className="grid gap-3">
          {sourceInsights.map((item) => (
            <div
              className="grid grid-cols-[140px_1fr_auto] items-center gap-3"
              key={item.source}
            >
              <span className="text-sm font-black text-[#244064]">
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
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function InsightCard({ helper, label, value }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-sm font-black text-teal-700">{label}</p>
      <strong className="mt-2 block text-2xl font-black text-[#10213f]">
        {value}
      </strong>
      <span className="mt-2 block text-sm font-semibold text-slate-500">
        {helper}
      </span>
    </article>
  )
}

function SettingsPanel({ applicationCount, onExportCsv, onExportPdf }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <h3 className="text-lg font-black text-[#10213f]">Data summary</h3>
        <p className="mt-2 text-sm font-semibold text-slate-500">
          Your tracker currently stores {applicationCount} applications in browser
          local storage.
        </p>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <h3 className="text-lg font-black text-[#10213f]">Exports</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-black text-white"
            onClick={onExportCsv}
            type="button"
          >
            <Download size={16} />
            Export CSV
          </button>
          <button
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-black text-white"
            onClick={onExportPdf}
            type="button"
          >
            <FileText size={16} />
            Export PDF
          </button>
        </div>
      </section>
    </div>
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

function PipelinePreview({ stats, statusCounts }) {
  return (
    <div className="relative z-10 rounded-2xl bg-white p-3 text-[#10213f] shadow-2xl sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-4 sm:mb-5">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="text-teal-600" size={18} />
          <h3 className="text-base font-black sm:text-xl">
            Application pipeline
          </h3>
        </div>
        <span className="rounded-xl bg-teal-50 p-2 text-teal-600 sm:p-3">
          <BriefcaseBusiness size={18} />
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
        {stats.slice(0, 3).map((item) => {
          const Icon = item.icon
          return (
            <div
              className="min-w-0 rounded-xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4"
              key={item.label}
            >
              <Icon className="mb-2 text-teal-600 sm:mb-5" size={15} />
              <strong className="block text-xl font-black leading-none sm:text-3xl">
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
    </div>
  )
}

function MetricCard({ item }) {
  const Icon = item.icon
  const tones = {
    teal: 'bg-teal-50 text-teal-600',
    sky: 'bg-sky-50 text-sky-600',
    violet: 'bg-violet-50 text-violet-600',
    amber: 'bg-amber-50 text-amber-500',
    emerald: 'bg-emerald-50 text-emerald-600',
  }

  return (
    <article className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${tones[item.tone]}`}>
        <Icon size={27} />
      </span>
      <div>
        <p className="text-sm font-bold text-slate-500">{item.label}</p>
        <strong className="block text-3xl font-black leading-none text-[#10213f]">
          {item.value}
        </strong>
        <span className="text-sm font-semibold text-slate-500">{item.helper}</span>
      </div>
    </article>
  )
}

function ApplicationForm({ editingId, form, onCancel, onChange, onSubmit }) {
  return (
    <form
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-3xl"
      onSubmit={onSubmit}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="text-teal-600" size={22} />
          <h2 className="text-xl font-black text-[#10213f]">
            {editingId ? 'Edit application' : 'Track a new application'}
          </h2>
        </div>
        {editingId && (
          <button
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-black text-slate-600"
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Company">
          <input
            className={inputClass}
            name="company"
            onChange={onChange}
            placeholder="Company name"
            required
            value={form.company}
          />
        </Field>
        <Field label="Role">
          <input
            className={inputClass}
            name="role"
            onChange={onChange}
            placeholder="Job title / Role"
            required
            value={form.role}
          />
        </Field>
        <Field label="Location">
          <input
            className={inputClass}
            name="location"
            onChange={onChange}
            placeholder="City or Remote"
            value={form.location}
          />
        </Field>
        <Field label="Source">
          <select
            className={inputClass}
            name="source"
            onChange={onChange}
            value={form.source}
          >
            <option value="">Select source</option>
            {sources.map((source) => (
              <option key={source}>{source}</option>
            ))}
          </select>
        </Field>
        <Field label="Priority">
          <select
            className={inputClass}
            name="priority"
            onChange={onChange}
            value={form.priority}
          >
            {priorities.map((priority) => (
              <option key={priority}>{priority}</option>
            ))}
          </select>
        </Field>
        <Field label="Notes (optional)">
          <textarea
            className={`${inputClass} min-h-11 py-3`}
            name="notes"
            onChange={onChange}
            placeholder="Add notes about this role..."
            value={form.notes}
          />
        </Field>
      </div>

      <button
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-700 text-sm font-black text-white shadow-lg shadow-teal-700/20 transition hover:-translate-y-0.5"
        type="submit"
      >
        <Plus size={18} />
        {editingId ? 'Save changes' : 'Add application'}
      </button>
    </form>
  )
}

function PipelineStatus({ statusCounts, total }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-3xl">
      <div className="mb-5 flex items-center gap-3">
        <Gauge className="text-teal-600" size={22} />
        <h2 className="text-xl font-black text-[#10213f]">
          Pipeline status overview
        </h2>
      </div>
      <div className="grid gap-5">
        {statusCounts.map((item) => (
          <ProgressRow item={item} key={item.status} total={total} showPercent />
        ))}
      </div>
    </section>
  )
}

function ProgressRow({ item, showPercent = false, total }) {
  const width = total === 0 ? 0 : Math.max((item.count / total) * 100, 4)
  const colors = {
    Saved: 'from-teal-500 to-amber-400',
    Applied: 'from-teal-500 to-amber-400',
    Interview: 'from-violet-500 to-violet-600',
    Offer: 'from-emerald-500 to-emerald-600',
    Rejected: 'from-slate-300 to-slate-400',
  }
  const icons = {
    Saved: Bookmark,
    Applied: Send,
    Interview: CalendarClock,
    Offer: CheckCircle2,
    Rejected: XCircle,
  }
  const Icon = icons[item.status] || Circle

  return (
    <div className="grid grid-cols-[88px_1fr_auto] items-center gap-3">
      <div className="flex items-center gap-2 text-sm font-black text-[#10213f]">
        <Icon className="text-teal-600" size={17} />
        {item.status}
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <span
          className={`block h-full rounded-full bg-gradient-to-r ${colors[item.status]}`}
          style={{ width: `${width}%` }}
        />
      </div>
      <div className="flex min-w-12 items-center justify-end gap-2 text-sm font-black">
        <span>{item.count}</span>
        {showPercent && (
          <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-500">
            {total === 0 ? 0 : Math.round((item.count / total) * 100)}%
          </span>
        )}
      </div>
    </div>
  )
}

function Field({ children, label }) {
  return (
    <label className="grid gap-2 text-sm font-black text-[#526b90]">
      {label}
      {children}
    </label>
  )
}

function OpportunityRow({ application, onDelete, onEdit }) {
  return (
    <article className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[320px_1fr_auto] lg:items-center">
      <div className="flex items-center gap-4">
        <CompanyLogo company={application.company} />
        <div>
          <h3 className="text-lg font-black text-[#10213f]">{application.role}</h3>
          <p className="text-sm font-bold text-slate-500">{application.company}</p>
          <span
            className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-black ${priorityStyles[application.priority]}`}
          >
            {application.priority} priority
          </span>
        </div>
      </div>

      <div className="grid gap-3 text-sm font-bold text-[#3d5578] md:grid-cols-4">
        <Detail label="Applied" value={formatDate(application.appliedDate)} icon={CalendarClock} />
        <Detail label="Follow-up" value={formatDate(application.followUpDate)} icon={Clock3} />
        <Detail label="Location" value={application.location || 'Not added'} icon={MapPin} />
        <Detail label="Source" value={application.source || 'Not added'} icon={BriefcaseBusiness} />
        <p className="md:col-span-4">
          <span className="text-slate-400">Notes: </span>
          {application.notes || 'No notes added.'}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 lg:justify-end">
        <span
          className={`rounded-full px-3 py-1 text-xs font-black ${statusStyles[application.status]}`}
        >
          {application.status}
        </span>
        <button
          className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-black text-blue-600"
          onClick={() => onEdit(application)}
          type="button"
        >
          <Edit3 size={15} />
          Edit
        </button>
        <button
          className="rounded-lg bg-rose-500 p-2.5 text-white"
          onClick={() => onDelete(application.id)}
          type="button"
          aria-label={`Delete ${application.company}`}
        >
          <Trash2 size={16} />
        </button>
        <ChevronRight className="hidden text-slate-400 lg:block" size={19} />
      </div>
    </article>
  )
}

function CompanyLogo({ company }) {
  const letter = company.charAt(0).toUpperCase()

  return (
    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-slate-950 to-teal-700 text-xl font-black text-white">
      {letter}
    </div>
  )
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-2">
      <Icon className="mt-0.5 shrink-0 text-[#526b90]" size={17} />
      <div>
        <p className="text-[0.68rem] font-black text-slate-400">{label}</p>
        <p>{value}</p>
      </div>
    </div>
  )
}

function formatDate(date) {
  if (!date) return 'Not set'

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}

function csvCell(value) {
  return `"${String(value || '').replaceAll('"', '""')}"`
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export default App
