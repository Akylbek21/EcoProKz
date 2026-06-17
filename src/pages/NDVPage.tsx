import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, PlusCircle, ShieldCheck } from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PageHeader } from '../components/PageHeader'
import { ProgressStepper } from '../components/ProgressStepper'
import { useAppContext } from '../app/AppContext'
import { StatusBadge } from '../components/StatusBadge'
import { DataTable } from '../components/DataTable'

const steps = [
  { label: 'Общие данные', completed: true },
  { label: 'Источники выбросов', completed: true },
  { label: 'Загрязняющие вещества', completed: true },
  { label: 'Методика', completed: true },
  { label: 'Исходные данные', completed: true },
  { label: 'Результаты', completed: true },
  { label: 'Проверка', completed: false },
  { label: 'Экспорт', completed: false },
]

export default function NDVPage() {
  const navigate = useNavigate()
  const { emissionSources, pollutants, calculations, showToast } = useAppContext()
  const [showResult, setShowResult] = useState(true)

  const sourceColumns = [
    { header: 'Номер источника', accessor: 'id' },
    { header: 'Название источника', accessor: 'name' },
    { header: 'Тип источника', accessor: 'type' },
    { header: 'Высота трубы', accessor: 'stackHeight' },
    { header: 'Диаметр', accessor: 'diameter' },
    { header: 'Температура ГВС', accessor: 'temperature' },
    { header: 'Скорость выхода', accessor: 'exitVelocity' },
    { header: 'Объём ГВС', accessor: 'flowRate' },
    { header: 'Координаты', accessor: 'coordinates' },
    { header: 'Часов работы', accessor: 'hoursPerYear' },
  ]

  const pollutantColumns = [
    { header: 'Код', accessor: 'code' },
    { header: 'Название вещества', accessor: 'name' },
    { header: 'Класс опасности', accessor: 'hazardClass' },
    { header: 'ПДК', accessor: 'pdk' },
    { header: 'Единица', accessor: 'unit' },
    { header: 'Источник выброса', accessor: 'sourceId' },
    { header: 'Выбрано', accessor: 'selected', render: (row: any) => (row.selected ? 'Да' : 'Нет') },
  ]

  const resultColumns = [
    { header: 'Источник', accessor: 'sourceName' },
    { header: 'Вещество', accessor: 'pollutantName' },
    { header: 'Формула', accessor: 'formula' },
    { header: 'г/с', accessor: 'gramsPerSecond' },
    { header: 'т/год', accessor: 'tonsPerYear' },
    { header: 'Норматив', accessor: 'normative' },
    { header: 'Статус', accessor: 'status', render: (row: any) => <StatusBadge status={row.status}>{row.status}</StatusBadge> },
  ]

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-panel bg-panel p-8 shadow-panel">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#2563EB]">Расчет НДВ</p>
            <h2 className="mt-3 text-4xl font-semibold text-slate-900">Центральный экран расчетов НДВ</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Пошаговый мастер для подготовки проекта НДВ с данными по объекту, источникам, веществам и результатам.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5 text-slate-700">
                <p className="text-sm text-slate-500">Объект</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Производственная база №1</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5 text-slate-700">
                <p className="text-sm text-slate-500">Компания</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">ТОО Shymkent Industrial Base</p>
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-panel bg-[#F8FAFC] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Статус расчета</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">Демо-режим</p>
              </div>
              <div className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">72%</div>
            </div>
            <div className="mt-6 h-4 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#16A34A]" style={{ width: '72%' }} />
            </div>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p>Проект подготовлен к MVP. Дальнейшая проверка и экспорт.</p>
              <p>Методика NCALayer готовится во 2 этапе.</p>
            </div>
          </div>
        </div>
      </div>

      <PageHeader title="НДВ" description="Пошаговый интерфейс для расчета выбросов" />
      <ProgressStepper steps={steps} />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-panel bg-panel p-6 shadow-panel">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Шаг 2: Источники выбросов</p>
                <p className="mt-1 text-sm text-slate-500">Управление демо-источниками</p>
              </div>
              <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]">
                <PlusCircle className="h-4 w-4" /> Добавить источник
              </button>
            </div>
            <DataTable columns={sourceColumns} data={emissionSources} />
          </div>
          <div className="rounded-[32px] border border-panel bg-panel p-6 shadow-panel">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Шаг 3: Загрязняющие вещества</p>
                <p className="mt-1 text-sm text-slate-500">Выбор демо-вещества и связь с источником</p>
              </div>
              <button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]">
                <ShieldCheck className="h-4 w-4" /> Выбрать методику
              </button>
            </div>
            <DataTable columns={pollutantColumns} data={pollutants} />
          </div>
          <div className="rounded-[32px] border border-panel bg-panel p-6 shadow-panel">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Шаг 6: Результаты расчета</p>
                <p className="mt-1 text-sm text-slate-500">Демонстрационный итоговый расчет</p>
              </div>
              <button type="button" onClick={() => { setShowResult(true); showToast('Демонстрационный расчет выполнен') }} className="inline-flex items-center gap-2 rounded-2xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]">
                <ArrowRight className="h-4 w-4" /> Запустить расчет
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                <p className="text-slate-500">Суммарный выброс, г/с</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">0.128</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                <p className="text-slate-500">Суммарный выброс, т/год</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">1.297</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                <p className="text-slate-500">Количество веществ</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">5</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                <p className="text-slate-500">Количество источников</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">3</p>
              </div>
            </div>
            {showResult ? <DataTable columns={resultColumns} data={calculations} /> : null}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[32px] border border-panel bg-slate-50 p-6 shadow-panel">
            <p className="text-sm font-semibold text-slate-900">Состояние расчета</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Текущий шаг</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">Результаты и проверка</p>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Рекомендации</p>
                <p className="mt-2 text-slate-700">Проверьте ПДК веществ и высоту источников перед экспортом.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[32px] border border-panel bg-white p-6 shadow-panel">
            <p className="text-sm font-semibold text-slate-900">Экспорт</p>
            <div className="mt-5 grid gap-3">
              <button type="button" onClick={() => showToast('Документ сформирован в демо-режиме')} className="rounded-2xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]">Сформировать Word</button>
              <button type="button" onClick={() => showToast('Документ сформирован в демо-режиме')} className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Сформировать PDF</button>
              <button type="button" onClick={() => showToast('Excel выгружен в демо-режиме')} className="rounded-2xl bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">Скачать Excel</button>
              <button type="button" onClick={() => navigate('/validation')} className="rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]">Перейти к проверке</button>
            </div>
          </div>
          <div className="app-card p-6">
            <p className="text-sm font-semibold text-[#0B1F33]">Мини-график результатов</p>
            <p className="mt-1 text-sm text-slate-500">Выбросы по основным веществам, т/год</p>
            <div className="mt-5 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={calculations.map((item) => ({ name: item.pollutantName, value: Number(item.tonsPerYear) }))} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0F766E" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
