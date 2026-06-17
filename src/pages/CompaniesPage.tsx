import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { DataTable } from '../components/DataTable'
import { Drawer } from '../components/Drawer'
import { FormInput } from '../components/FormInput'
import { StatusBadge } from '../components/StatusBadge'
import { useAppContext } from '../app/AppContext'
import type { Company } from '../types'

export default function CompaniesPage() {
  const navigate = useNavigate()
  const { companies, addCompany, showToast } = useAppContext()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<Omit<Company, 'id' | 'objectsCount' | 'status'>>({
    name: '',
    bin: '',
    region: '',
    contactPerson: '',
    phone: '',
    email: '',
    registrationAddress: '',
    actualAddress: '',
    director: '',
    oked: '',
    activity: '',
    bankDetails: '',
  })

  const columns = useMemo(
    () => [
      { header: 'Название компании', accessor: 'name' },
      { header: 'БИН / ИИН', accessor: 'bin' },
      { header: 'Регион', accessor: 'region' },
      { header: 'Контактное лицо', accessor: 'contactPerson' },
      { header: 'Телефон', accessor: 'phone' },
      { header: 'Email', accessor: 'email' },
      { header: 'Количество объектов', accessor: 'objectsCount' },
      { header: 'Статус', accessor: 'status', render: (row: Company) => <StatusBadge status={row.status}>{row.status}</StatusBadge> },
    ],
    [],
  )

  const handleSubmit = () => {
    addCompany({
      ...form,
      id: `company-${Date.now()}`,
      objectsCount: 0,
      status: 'Активна',
    })
    setOpen(false)
    setForm({
      name: '',
      bin: '',
      region: '',
      contactPerson: '',
      phone: '',
      email: '',
      registrationAddress: '',
      actualAddress: '',
      director: '',
      oked: '',
      activity: '',
      bankDetails: '',
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Компании"
        description="Список партнеров и состояние их объектов"
        actions={
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" /> Добавить компанию
          </button>
        }
      />
      <DataTable
        columns={columns}
        data={companies}
        statusKey="status"
        onAction={(company: Company) => (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => navigate(`/companies/${company.id}`)} className="rounded-xl bg-[#0B1F33] px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800">Открыть</button>
            <button type="button" onClick={() => showToast('Редактирование компании открыто в демо-режиме')} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50">Редактировать</button>
            <button type="button" onClick={() => showToast('Удаление отключено в демо-режиме')} className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100">Удалить</button>
          </div>
        )}
      />

      <Drawer
        title="Добавить компанию"
        description="Карточка юридического лица для расчетов, проектов и документооборота EcoCalc KZ."
        open={open}
        onClose={() => setOpen(false)}
        actions={
          <>
            <button type="button" onClick={() => setOpen(false)} className="btn-secondary">
              Отмена
            </button>
            <button type="button" onClick={handleSubmit} className="btn-primary">
              Сохранить
            </button>
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Название компании
            <FormInput value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="ТОО Shymkent Industrial Base" />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            БИН / ИИН
            <FormInput value={form.bin} onChange={(event) => setForm({ ...form, bin: event.target.value })} placeholder="140240017782" />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Регион
            <FormInput value={form.region} onChange={(event) => setForm({ ...form, region: event.target.value })} placeholder="г. Шымкент" />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Контактное лицо
            <FormInput value={form.contactPerson} onChange={(event) => setForm({ ...form, contactPerson: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Телефон
            <FormInput value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Email
            <FormInput value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Юридический адрес
            <FormInput value={form.registrationAddress} onChange={(event) => setForm({ ...form, registrationAddress: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Фактический адрес
            <FormInput value={form.actualAddress} onChange={(event) => setForm({ ...form, actualAddress: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Директор
            <FormInput value={form.director} onChange={(event) => setForm({ ...form, director: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            ОКЭД
            <FormInput value={form.oked} onChange={(event) => setForm({ ...form, oked: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Вид деятельности
            <FormInput value={form.activity} onChange={(event) => setForm({ ...form, activity: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Банковские реквизиты
            <FormInput value={form.bankDetails} onChange={(event) => setForm({ ...form, bankDetails: event.target.value })} />
          </label>
        </div>
      </Drawer>
    </div>
  )
}
