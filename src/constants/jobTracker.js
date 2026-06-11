import {
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Gauge,
  Home,
  Layers3,
  Settings,
  Star,
  Users,
} from 'lucide-react'

export const STORAGE_KEY = 'jobflow-applications'

export const blankForm = {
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

export const statuses = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']
export const priorities = ['High', 'Medium', 'Low']
export const sources = ['LinkedIn', 'Referral', 'Company careers', 'Naukri', 'Other']

export const inputClass =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100'

export const statusStyles = {
  Saved: 'bg-violet-100 text-violet-700',
  Applied: 'bg-sky-100 text-sky-700',
  Interview: 'bg-teal-100 text-teal-700',
  Offer: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-rose-100 text-rose-700',
}

export const priorityStyles = {
  High: 'bg-rose-100 text-rose-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-emerald-100 text-emerald-700',
}

export const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: Home },
  { key: 'applications', label: 'Applications', icon: BriefcaseBusiness },
  { key: 'pipeline', label: 'Pipeline', icon: Gauge },
  { key: 'interviews', label: 'Interviews', icon: Users },
  { key: 'followups', label: 'Follow-ups', icon: Clock3 },
  { key: 'insights', label: 'Insights', icon: Layers3 },
  { key: 'settings', label: 'Settings', icon: Settings },
]

export function createInitialApplications() {
  return [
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
    {
      id: crypto.randomUUID(),
      company: 'microsoft',
      role: 'frontend developer',
      status: 'Applied',
      priority: 'High',
      location: 'gurugram',
      source: 'LinkedIn',
      appliedDate: '2026-06-11',
      followUpDate: '',
      notes: 'i want this job',
    },
  ]
}

export function createStats(applications) {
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
}
