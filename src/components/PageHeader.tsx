import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-slate-500">EcoCalc KZ · Республика Казахстан</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal text-[#0B1F33] sm:text-[32px]">{title}</h1>
        {description ? <p className="mt-2 max-w-3xl text-[15px] leading-7 text-slate-600">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  )
}
