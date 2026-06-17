import type { ValidationIssue } from '../types'
import { AlertTriangle, Info } from 'lucide-react'

export function ValidationList({ issues }: { issues: ValidationIssue[] }) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">Проверка проекта</p>
          <p className="text-sm text-slate-500">Критические ошибки и предупреждения</p>
        </div>
        <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">{issues.filter((issue) => issue.type === 'error').length} ошибки</span>
      </div>
      <div className="space-y-4">
        {issues.map((issue) => (
          <div key={issue.id} className="flex items-start gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="mt-1">
              {issue.type === 'error' ? <AlertTriangle className="h-5 w-5 text-rose-600" /> : <Info className="h-5 w-5 text-amber-600" />}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{issue.message}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">{issue.type === 'error' ? 'Ошибка' : 'Предупреждение'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
