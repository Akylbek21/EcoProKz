import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { DataTable } from '../components/DataTable'
import { Drawer } from '../components/Drawer'
import { FormInput } from '../components/FormInput'
import { FormSelect } from '../components/FormSelect'
import { StatusBadge } from '../components/StatusBadge'
import { useAppContext } from '../app/AppContext'
import type { EcoObject } from '../types'

const categories = ['Промышленный', 'Складской', 'Производственный']

export default function ObjectsPage() {
  const navigate = useNavigate()
  const { objects, companies, addObject, showToast } = useAppContext()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<Omit<EcoObject, 'id' | 'hasNDV' | 'hasSZZ' | 'hasPEK' | 'status'>>({
    name: '',
    companyId: '',
    address: '',
    region: '',
    category: 'Промышленный',
    activity: '',
    coordinates: '',
    workMode: '',
    workingDaysPerYear: 250,
    shifts: 1,
    permit: false,
  })

  const columns = useMemo(
    () => [
      { header: 'Название объекта', accessor: 'name' },
      { header: 'Компания', accessor: 'companyName' },
      { header: 'Адрес', accessor: 'address' },
      { header: 'Регион', accessor: 'region' },
      { header: 'Категория', accessor: 'category' },
      { header: 'Вид деятельности', accessor: 'activity' },
      { header: 'Наличие НДВ', accessor: 'hasNDV', render: (row: EcoObject) => (row.hasNDV ? 'Да' : 'Нет') },
      { header: 'Наличие СЗЗ', accessor: 'hasSZZ', render: (row: EcoObject) => (row.hasSZZ ? 'Да' : 'Нет') },
      { header: 'Наличие ПЭК', accessor: 'hasPEK', render: (row: EcoObject) => (row.hasPEK ? 'Да' : 'Нет') },
      { header: 'Статус', accessor: 'status', render: (row: EcoObject) => <StatusBadge status={row.status}>{row.status}</StatusBadge> },
    ],
    [],
  )

  const data = useMemo(
    () => objects.map((object) => ({
      ...object,
      companyName: companies.find((company) => company.id === object.companyId)?.name ?? '-',
    })),
    [objects, companies],
  )

  const handleSubmit = () => {
    addObject({
      ...form,
      id: `object-${Date.now()}`,
      hasNDV: true,
      hasSZZ: true,
      hasPEK: false,
      status: 'Активен',
    })
    setOpen(false)
    setForm({
      name: '',
      companyId: companies[0]?.id ?? '',
      address: '',
      region: '',
      category: 'Промышленный',
      activity: '',
      coordinates: '',
      workMode: '',
      workingDaysPerYear: 250,
      shifts: 1,
      permit: false,
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Объекты"
        description="Управление объектами, которые нуждаются в расчетах"
        actions={
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" /> Добавить объект
          </button>
        }
      />
      <DataTable
        columns={columns}
        data={data}
        statusKey="status"
        onAction={(object: EcoObject) => (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => navigate(`/objects/${object.id}`)} className="rounded-xl bg-[#0B1F33] px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800">Открыть</button>
            <button type="button" onClick={() => showToast('Редактирование объекта открыто в демо-режиме')} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50">Редактировать</button>
            <button type="button" onClick={() => showToast('Удаление отключено в демо-режиме')} className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100">Удалить</button>
          </div>
        )}
      />

      <Drawer
        title="Добавить объект"
        description="Производственная площадка, по которой будут вестись экологические расчеты и документы."
        open={open}
        onClose={() => setOpen(false)}
        actions={
          <>
            <button type="button" onClick={() => setOpen(false)} className="btn-secondary">
              Отмена
            </button>
            <button type="button" onClick={handleSubmit} className="btn-primary">
              Сохранить объект
            </button>
          </>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Название объекта
            <FormInput value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Компания
            <FormSelect value={form.companyId} onChange={(event) => setForm({ ...form, companyId: event.target.value })}>
              <option value="">Выберите компанию</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id}>{company.name}</option>
              ))}
            </FormSelect>
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Адрес
            <FormInput value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Регион
            <FormInput value={form.region} onChange={(event) => setForm({ ...form, region: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Координаты
            <FormInput value={form.coordinates} onChange={(event) => setForm({ ...form, coordinates: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Категория объекта
            <FormSelect value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as any })}>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </FormSelect>
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Вид деятельности
            <FormInput value={form.activity} onChange={(event) => setForm({ ...form, activity: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Режим работы
            <FormInput value={form.workMode} onChange={(event) => setForm({ ...form, workMode: event.target.value })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Рабочих дней в году
            <FormInput type="number" value={form.workingDaysPerYear} onChange={(event) => setForm({ ...form, workingDaysPerYear: Number(event.target.value) })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Количество смен
            <FormInput type="number" value={form.shifts} onChange={(event) => setForm({ ...form, shifts: Number(event.target.value) })} />
          </label>
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Наличие разрешения
            <FormSelect value={form.permit ? 'yes' : 'no'} onChange={(event) => setForm({ ...form, permit: event.target.value === 'yes' })}>
              <option value="yes">Да</option>
              <option value="no">Нет</option>
            </FormSelect>
          </label>
        </div>
      </Drawer>
    </div>
  )
}
