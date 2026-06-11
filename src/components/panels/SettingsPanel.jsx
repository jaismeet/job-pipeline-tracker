import { Download, FileText } from 'lucide-react'
import { cardPopClass } from '../../constants/ui.js'
import { Reveal } from '../shared/Reveal.jsx'

export function SettingsPanel({ applicationCount, onExportCsv, onExportPdf }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Reveal
        as="section"
        className={`rounded-2xl border border-slate-200 bg-slate-50 p-5 ${cardPopClass}`}
        direction="right"
      >
        <h3 className="text-lg font-black text-[#10213f]">Data summary</h3>
        <p className="mt-2 text-sm font-semibold text-slate-500">
          Your tracker currently stores {applicationCount} applications in
          browser local storage.
        </p>
      </Reveal>
      <Reveal
        as="section"
        className={`rounded-2xl border border-slate-200 bg-slate-50 p-5 ${cardPopClass}`}
        direction="left"
      >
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
      </Reveal>
    </div>
  )
}
