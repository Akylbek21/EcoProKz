import { useState } from 'react'
import { AlertTriangle, Database, Tag, Wrench } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'

const tabs = ['Загрязняющие вещества', 'ПДК', 'Методики', 'Отходы', 'Коэффициенты', 'Шаблоны']

const rows = [
  { code: '0301', name: 'Азота диоксид', value: '0.1 мг/м3', source: 'Справочник ПДК РК', actualDate: '2025-06-01', version: 'v2025.1', status: 'На проверке' },
  { code: '0337', name: 'Углерода оксид', value: '5 мг/м3', source: 'Санитарные нормы', actualDate: '2025-06-01', version: 'v2025.1', status: 'Готово' },
  { code: '0143', name: 'Марганец', value: '0.01 мг/м3', source: 'Методика НДВ', actualDate: '2024-11-12', version: 'v2024.4', status: 'Предупреждение' },
  { code: 'W-150203', name: 'Загрязненная ветошь', value: 'класс 3', source: 'Классификатор отходов', actualDate: '2025-02-20', version: 'v2025.0', status: 'Готово' },
]

export default function ReferencesPage() {
  const [activeTab, setActiveTab] = useState(tabs[0])

  return (
    <div className="space-y-6">
      <PageHeader title="Справочники" description="Нормативная база EcoCalc KZ: вещества, ПДК, методики, отходы, коэффициенты и шаблоны." />

      <div className="rounded-[20px] border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-800">
        <div className="flex gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>Все справочники в демо-режиме. Перед промышленным запуском требуется проверка методологом и утверждение источников данных.</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  activeTab === tab ? 'bg-[#0F766E] text-white shadow-md' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="app-card overflow-hidden">
            <div className="border-b border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-[#0B1F33]">{activeTab}</p>
              <p className="mt-1 text-sm text-slate-500">Источник данных, версия, дата актуальности и статус проверки.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-[13px] text-slate-700">
                <thead className="bg-[#F8FAFC] text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  <tr>
                    <th className="px-4 py-4">Код</th>
                    <th className="px-4 py-4">Название</th>
                    <th className="px-4 py-4">Значение</th>
                    <th className="px-4 py-4">Источник</th>
                    <th className="px-4 py-4">Дата актуальности</th>
                    <th className="px-4 py-4">Версия</th>
                    <th className="px-4 py-4">Статус</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((row) => (
                    <tr key={row.code} className="transition hover:bg-[#F8FAFC]">
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-[#0B1F33]">{row.code}</td>
                      <td className="whitespace-nowrap px-4 py-4">{row.name}</td>
                      <td className="whitespace-nowrap px-4 py-4">{row.value}</td>
                      <td className="whitespace-nowrap px-4 py-4">{row.source}</td>
                      <td className="whitespace-nowrap px-4 py-4">{row.actualDate}</td>
                      <td className="whitespace-nowrap px-4 py-4">{row.version}</td>
                      <td className="whitespace-nowrap px-4 py-4"><StatusBadge status={row.status}>{row.status}</StatusBadge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <Tag className="h-5 w-5 text-[#0F766E]" />
              <p className="text-lg font-semibold">Обновление справочников</p>
            </div>
            <p className="text-sm leading-6 text-slate-600">Данные обновляются вручную для демонстрационного режима. В промышленной версии обновление должно идти через backend, журнал изменений и методологическое согласование.</p>
          </div>
          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <Wrench className="h-5 w-5 text-[#2563EB]" />
              <p className="text-lg font-semibold">Методики и коэффициенты</p>
            </div>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Методика расчета НДВ · v2025.1</div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Коэффициенты выбросов · v2024.4</div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Категории объектов · v2025.0</div>
            </div>
          </div>
          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <Database className="h-5 w-5 text-slate-600" />
              <p className="text-lg font-semibold">Контур нормативной базы</p>
            </div>
            <p className="text-sm leading-6 text-slate-600">Подготовлены поля источника, версии, актуальности и статуса для будущей интеграции с backend-хранилищем.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
