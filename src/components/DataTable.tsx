import type { ReactNode } from 'react'
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'

interface DataTableProps {
  columns: Array<{ header: string; accessor: string; render?: (row: any) => ReactNode }>
  data: any[]
  statusKey?: string
  onAction?: (row: any) => ReactNode
}

export function DataTable({ columns, data, statusKey, onAction }: DataTableProps) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Все')

  const rows = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch = !search ||
        columns.some((col) => {
          const value = item[col.accessor]
          return String(value ?? '').toLowerCase().includes(search.toLowerCase())
        })
      const matchesStatus = statusFilter === 'Все' || !statusKey || item[statusKey] === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [columns, data, search, statusFilter, statusKey])

  const statuses = useMemo(() => {
    if (!statusKey) return []
    return Array.from(new Set(data.map((item) => item[statusKey]).filter(Boolean)))
  }, [data, statusKey])

  return (
    <div className="app-card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Поиск по таблице"
            className="h-11 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#0F766E] focus:ring-4 focus:ring-emerald-100"
          />
        </div>
        {statusKey ? (
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="h-11 w-full max-w-[240px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-700 outline-none transition focus:border-[#0F766E] focus:ring-4 focus:ring-emerald-100"
          >
            <option>Все</option>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        ) : null}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-[13px] text-slate-700">
          <thead className="sticky top-0 z-10 bg-[#F8FAFC]">
            <tr className="border-b border-slate-200 text-[11px] uppercase tracking-[0.16em] text-slate-500">
              {columns.map((column) => (
                <th key={column.header} className="whitespace-nowrap px-4 py-4 font-bold">{column.header}</th>
              ))}
              {onAction ? <th className="whitespace-nowrap px-4 py-4 font-bold">Действия</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (onAction ? 1 : 0)} className="px-4 py-12 text-center text-sm text-slate-500">
                  Нет данных по фильтру
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="bg-white transition hover:bg-[#F8FAFC]">
                  {columns.map((column) => (
                    <td key={column.accessor} className="whitespace-nowrap px-4 py-4 align-middle">
                      {column.render ? column.render(row) : row[column.accessor]}
                    </td>
                  ))}
                  {onAction ? <td className="px-4 py-4 align-middle">{onAction(row)}</td> : null}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
