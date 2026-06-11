import { Layers3, Menu, X } from 'lucide-react'

export function ResponsiveNavigation({
  activeSection,
  isOpen,
  items,
  onClose,
  onSelect,
}) {
  return (
    <>
      <aside className="fixed left-0 top-0 z-30 hidden h-dvh w-[276px] overflow-hidden border-r border-slate-200 bg-white xl:flex xl:flex-col">
        <SidebarPanel
          activeSection={activeSection}
          items={items}
          onSelect={onSelect}
        />
      </aside>

      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 xl:hidden ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          aria-label="Close navigation"
          className={`absolute inset-0 bg-slate-950/45 transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={onClose}
          type="button"
        />
        <aside
          aria-label="Primary navigation"
          className={`absolute left-0 top-0 flex h-dvh max-h-dvh w-[min(86vw,320px)] flex-col overflow-hidden border-r border-slate-200 bg-white shadow-2xl shadow-slate-950/20 transition-transform duration-300 ease-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          id="mobile-navigation"
        >
          <div className="shrink-0 border-b border-slate-100 bg-white pr-4">
            <div className="flex items-center justify-between">
            <BrandLockup />
            <button
              aria-label="Close navigation"
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
              onClick={onClose}
              type="button"
            >
              <X size={20} />
            </button>
            </div>
          </div>
          <SidebarPanel
            activeSection={activeSection}
            items={items}
            onSelect={onSelect}
            showBrand={false}
          />
        </aside>
      </div>
    </>
  )
}

export function MobileTopBar({ isOpen, onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 -mx-3 mb-3 border-b border-slate-200/80 bg-white px-4 py-3 shadow-[0_10px_28px_rgba(15,23,42,0.05)] sm:-mx-5 sm:px-5 xl:hidden">
      <div className="flex items-center justify-between gap-3">
        <BrandLockup compact />
        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label="Open navigation"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-[#10213f] shadow-sm transition hover:bg-slate-50"
          onClick={onMenuClick}
          type="button"
        >
          <Menu size={22} />
        </button>
      </div>
    </header>
  )
}

function SidebarPanel({
  activeSection,
  items,
  onSelect,
  showBrand = true,
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
      {showBrand && <BrandLockup />}
      <SidebarNavigation
        activeSection={activeSection}
        items={items}
        onSelect={onSelect}
      />
      <SidebarCta onSelect={onSelect} />
    </div>
  )
}

function BrandLockup({ compact = false }) {
  return (
    <div
      className={`flex min-w-0 items-center gap-3 ${
        compact ? 'py-0' : 'px-7 py-8'
      }`}
    >
      <div
        className={`grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-700 text-white shadow-lg shadow-teal-600/25 ${
          compact ? 'h-10 w-10 rounded-xl' : 'h-11 w-11'
        }`}
      >
        <Layers3 size={compact ? 20 : 24} />
      </div>
      <div className="min-w-0">
        <h1
          className={`truncate font-black leading-none text-[#071a3a] ${
            compact ? 'text-lg' : 'text-2xl'
          }`}
        >
          JobFlow
        </h1>
        <p
          className={`truncate font-extrabold leading-none text-teal-500 ${
            compact ? 'text-xs' : 'text-xl'
          }`}
        >
          Tracker
        </p>
      </div>
    </div>
  )
}

function SidebarNavigation({ activeSection, items, onSelect }) {
  return (
    <nav className="grid gap-3 px-5 py-5 xl:py-0">
      {items.map((item) => {
        const Icon = item.icon

        return (
          <button
            className={`flex items-center gap-4 rounded-xl px-4 py-4 text-sm font-black transition ${
              activeSection === item.key
                ? 'bg-teal-50 text-teal-700 shadow-sm'
                : 'text-[#244064] hover:bg-slate-50'
            }`}
            key={item.label}
            onClick={() => onSelect(item.key)}
            type="button"
          >
            <Icon size={19} />
            <span className="truncate">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

function SidebarCta({ onSelect }) {
  return (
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
          className="mt-5 w-full rounded-xl bg-teal-50 px-4 py-3 text-sm font-black text-teal-700 transition hover:bg-teal-100"
          onClick={() => onSelect('insights')}
          type="button"
        >
          View insights
        </button>
      </div>
    </div>
  )
}
