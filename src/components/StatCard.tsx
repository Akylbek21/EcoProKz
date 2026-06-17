import type { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: ReactNode
  accent?: string
  delta?: string
  tone?: 'green' | 'blue' | 'orange' | 'red'
}

const toneBorder = {
  green: 'border-t-[#0F766E]',
  blue: 'border-t-[#2563EB]',
  orange: 'border-t-[#F59E0B]',
  red: 'border-t-[#DC2626]',
}

export function StatCard({
  title,
  value,
  description,
  icon,
  accent = 'from-[#0F766E] to-[#16A34A]',
  delta = '+12%',
  tone = 'green',
}: StatCardProps) {
  return (
    <div className={`app-card overflow-hidden border-t-4 ${toneBorder[tone]} p-6`}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-[#0B1F33]">{value}</p>
        </div>
        <div className={`flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gradient-to-br ${accent} p-3 text-white shadow-md`}>
          {icon}
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500">{description}</p>
        <span className="rounded-full bg-[#EEF3F0] px-3 py-1 text-xs font-bold text-[#0F766E]">{delta}</span>
      </div>
    </div>
  )
}
