import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { DataTable } from '../components/DataTable'
import { StatusBadge } from '../components/StatusBadge'
import { useAppContext } from '../app/AppContext'

export default function ProjectsPage() {
  const navigate = useNavigate()
  const { projects, companies, objects, showToast } = useAppContext()
  const [projectType, setProjectType] = useState('Все')

  const data = useMemo(
    () => projects
      .filter((project) => projectType === 'Все' || project.type === projectType)
      .map((project) => ({
        ...project,
        companyName: companies.find((company) => company.id === project.companyId)?.name ?? '-',
        objectName: objects.find((object) => object.id === project.objectId)?.name ?? '-',
      })),
    [projects, companies, objects, projectType],
  )

  const columns = [
    { header: 'Номер проекта', accessor: 'number' },
    { header: 'Компания', accessor: 'companyName' },
    { header: 'Объект', accessor: 'objectName' },
    { header: 'Тип проекта', accessor: 'type' },
    { header: 'Ответственный эколог', accessor: 'responsible' },
    {
      header: 'Готовность %',
      accessor: 'readiness',
      render: (row: any) => (
        <div className="min-w-[120px]">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0B1F33]">{row.readiness}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#16A34A]" style={{ width: `${row.readiness}%` }} />
          </div>
        </div>
      ),
    },
    { header: 'Статус', accessor: 'status', render: (row: any) => <StatusBadge status={row.status}>{row.status}</StatusBadge> },
    { header: 'Дата создания', accessor: 'createdAt' },
    { header: 'Дедлайн', accessor: 'deadline' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Проекты"
        description="Список всех расчетных проектов и статусов"
        actions={<select className="h-11 w-full max-w-xs rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-[#0F766E] focus:ring-4 focus:ring-emerald-100" value={projectType} onChange={(event) => setProjectType(event.target.value)}>
          <option>Все</option>
          <option>НДВ</option>
          <option>СЗЗ</option>
          <option>РООС</option>
          <option>ОВОС</option>
          <option>ПУО</option>
          <option>ПЭК</option>
        </select>}
      />
      <DataTable
        columns={columns}
        data={data}
        statusKey="status"
        onAction={(project: any) => (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => navigate(project.type === 'НДВ' ? '/ndv' : '/documents')} className="rounded-xl bg-[#0B1F33] px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800">Открыть</button>
            <button type="button" onClick={() => navigate('/validation')} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50">Проверить</button>
            <button type="button" onClick={() => showToast(`Проект ${project.number} обновлен в демо-режиме`)} className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100">Статус</button>
          </div>
        )}
      />
    </div>
  )
}
