import type { ReactNode } from 'react'
import { cn } from '../utils/cn'

const statusStyles: Record<string, string> = {
  Готово: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Готов: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  'Готов к MVP': 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Сформирован: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Подписан: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Активна: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Активен: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  OK: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  'В работе': 'bg-blue-100 text-blue-800 ring-blue-200',
  'Отправлен на подпись': 'bg-blue-100 text-blue-800 ring-blue-200',
  'Демо-режим': 'bg-blue-100 text-blue-800 ring-blue-200',
  Ошибка: 'bg-red-100 text-red-800 ring-red-200',
  'Есть ошибки': 'bg-red-100 text-red-800 ring-red-200',
  Error: 'bg-red-100 text-red-800 ring-red-200',
  Предупреждение: 'bg-amber-100 text-amber-800 ring-amber-200',
  Warning: 'bg-amber-100 text-amber-800 ring-amber-200',
  Черновик: 'bg-slate-100 text-slate-700 ring-slate-200',
  Архив: 'bg-slate-100 text-slate-700 ring-slate-200',
  'На проверке': 'bg-violet-100 text-violet-800 ring-violet-200',
  Проверяется: 'bg-violet-100 text-violet-800 ring-violet-200',
  Отклонен: 'bg-red-100 text-red-800 ring-red-200',
  'В разработке': 'bg-amber-100 text-amber-800 ring-amber-200',
  'Требует методолога': 'bg-amber-100 text-amber-800 ring-amber-200',
  'Архитектура готова': 'bg-emerald-100 text-emerald-800 ring-emerald-200',
}

interface StatusBadgeProps {
  children: ReactNode
  status: string
}

export function StatusBadge({ children, status }: StatusBadgeProps) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-3 py-1.5 text-[12px] font-bold ring-1', statusStyles[status] ?? 'bg-slate-100 text-slate-700 ring-slate-200')}>
      {children}
    </span>
  )
}
