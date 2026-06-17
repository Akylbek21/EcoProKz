import { Archive } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { useAppContext } from '../app/AppContext'

export default function PUOPage() {
  const { wasteItems } = useAppContext()

  return (
    <div className="space-y-6">
      <PageHeader
        title="ПУО"
        description="Управление отходами производства"
        actions={
          <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#16A34A] px-4 py-3 text-sm font-semibold text-white transition hover:from-[#115E59] hover:to-[#15835E]">
            Обновить реестр
          </button>
        }
      />
      <div className="rounded-[32px] bg-panel p-6 shadow-panel">
        <div className="mb-6 flex items-center justify-between gap-3 text-slate-900">
          <div className="flex items-center gap-3">
            <Archive className="h-5 w-5 text-emerald-600" />
            <p className="text-lg font-semibold">Таблица отходов</p>
          </div>
          <span className="rounded-2xl bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">Всего записей: {wasteItems.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm text-slate-700">
            <thead>
              <tr className="text-xs uppercase tracking-[0.18em] text-slate-500">
                <th className="px-3 py-3 sm:px-4">Наименование</th>
                <th className="px-3 py-3 sm:px-4">Код</th>
                <th className="px-3 py-3 sm:px-4">Класс опасности</th>
                <th className="px-3 py-3 sm:px-4">Источник</th>
                <th className="px-3 py-3 sm:px-4">Количество т/год</th>
                <th className="px-3 py-3 sm:px-4">Место накопления</th>
                <th className="px-3 py-3 sm:px-4">Способ передачи</th>
                <th className="px-3 py-3 sm:px-4">Контрагент</th>
              </tr>
            </thead>
            <tbody>
              {wasteItems.map((item) => (
                <tr key={item.id} className="rounded-3xl bg-slate-50 hover:bg-white transition">
                  <td className="px-3 py-4 sm:px-4">{item.name}</td>
                  <td className="px-3 py-4 sm:px-4">{item.code}</td>
                  <td className="px-3 py-4 sm:px-4">{item.hazardClass}</td>
                  <td className="px-3 py-4 sm:px-4">{item.source}</td>
                  <td className="px-3 py-4 sm:px-4">{item.quantity}</td>
                  <td className="px-3 py-4 sm:px-4">{item.storage}</td>
                  <td className="px-3 py-4 sm:px-4">{item.transferWay}</td>
                  <td className="px-3 py-4 sm:px-4">{item.counterparty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
