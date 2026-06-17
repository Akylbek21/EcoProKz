import type { ReactNode } from 'react'

interface ModuleCardProps {
  title: string
  description: string
  status: string
  details: string
  action: ReactNode
  accent?: string
  icon?: ReactNode
  projects?: number
  progress?: number
}

export function ModuleCard({
  title,
  description,
  status,
  details,
  action,
  accent = 'from-[#0F766E] to-[#16A34A]',
  icon,
  projects = 8,
  progress = 72,
}: ModuleCardProps) {
  return (
    <div className="app-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-md`}>
          {icon ?? <span className="text-sm font-bold">{title.slice(0, 2)}</span>}
        </div>
        <span className="rounded-full bg-[#EEF3F0] px-3 py-1.5 text-xs font-bold text-[#0F766E]">{status}</span>
      </div>
      <div className="mt-5">
        <p className="text-xl font-semibold text-[#0B1F33]">{title}</p>
        <p className="mt-2 min-h-[44px] text-sm leading-6 text-slate-600">{description}</p>
      </div>
      <div className="mt-5 rounded-2xl bg-[#F8FAFC] p-4 text-sm text-slate-700">{details}</div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <p className="text-xs text-slate-500">Проекты</p>
          <p className="mt-1 font-semibold text-[#0B1F33]">{projects}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <p className="text-xs text-slate-500">Готовность</p>
          <p className="mt-1 font-semibold text-[#0B1F33]">{progress}%</p>
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full bg-gradient-to-r ${accent}`} style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-5">{action}</div>
    </div>
  )
}
