import { BriefcaseBusiness, Plus } from 'lucide-react'
import { inputClass, priorities, sources } from '../../constants/jobTracker.js'
import { cardPopClass } from '../../constants/ui.js'
import { Reveal } from '../shared/Reveal.jsx'

export function ApplicationForm({ editingId, form, onCancel, onChange, onSubmit }) {
  return (
    <Reveal
      as="form"
      className={`rounded-[16px] border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5 ${cardPopClass}`}
      direction="right"
      onSubmit={onSubmit}
    >
      <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
        <div className="flex items-center gap-3">
          <BriefcaseBusiness className="text-teal-600" size={22} />
          <h2 className="text-base font-extrabold text-[#07183a] sm:text-xl sm:font-black">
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

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <Field className="col-span-2 md:col-span-1" label="Company">
          <input
            className={inputClass}
            name="company"
            onChange={onChange}
            placeholder="Company name"
            required
            value={form.company}
          />
        </Field>
        <Field className="col-span-2 md:col-span-1" label="Role">
          <input
            className={inputClass}
            name="role"
            onChange={onChange}
            placeholder="Job title / Role"
            required
            value={form.role}
          />
        </Field>
        <Field className="col-span-2 md:col-span-1" label="Location">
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
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-red-500" />
            <select
              className={`${inputClass} pl-9`}
              name="priority"
              onChange={onChange}
              value={form.priority}
            >
              {priorities.map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>
          </div>
        </Field>
        <Field className="col-span-2 md:col-span-1" label="Notes (optional)">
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
    </Reveal>
  )
}

function Field({ children, className = '', label }) {
  return (
    <label className={`grid gap-2 text-xs font-extrabold text-[#526b90] sm:text-sm sm:font-black ${className}`}>
      {label}
      {children}
    </label>
  )
}
