import { cardPopClass } from '../../constants/ui.js'
import { Reveal } from '../shared/Reveal.jsx'

export function FocusPanel({ children, icon: Icon, title }) {
  return (
    <Reveal
      as="section"
      className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5 ${cardPopClass}`}
      direction="up"
    >
      <div className="mb-5 flex items-center gap-3">
        <Icon className="text-teal-600" size={24} />
        <h2 className="text-2xl font-black text-[#10213f]">{title}</h2>
      </div>
      <div className="grid gap-5">{children}</div>
    </Reveal>
  )
}
