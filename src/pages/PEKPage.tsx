import { MapPin } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'
import { useAppContext } from '../app/AppContext'

export default function PEKPage() {
  const { monitoringPoints } = useAppContext()

  return (
    <div className="space-y-6">
      <PageHeader
        title="ПЭК"
        description="Макет производственного экологического контроля"
        actions={
          <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#16A34A] px-4 py-3 text-sm font-semibold text-white transition hover:from-[#115E59] hover:to-[#15835E]">
            Обновить график
          </button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6 rounded-[32px] bg-panel p-6 shadow-panel">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Программа ПЭК</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">Ежемесячный контроль выбросов и шума.</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Точки мониторинга</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">4 точки на территории объекта</p>
            </div>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="font-semibold text-slate-900">Лабораторные протоколы</p>
            <p className="mt-3 text-sm text-slate-700">Регулярные приемки в аккредитованной лаборатории.</p>
          </div>
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="font-semibold text-slate-900">Отчетность</p>
            <p className="mt-3 text-sm text-slate-700">Подготовка форм по ПЭК для государственных органов.</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Общий статус</p>
            <StatusBadge status="В работе">В работе</StatusBadge>
          </div>
        </div>
        <div className="rounded-[32px] bg-white p-6 shadow-panel">
          <div className="mb-4 flex items-center gap-3 text-slate-900">
            <MapPin className="h-5 w-5 text-brand-600" />
            <p className="text-lg font-semibold">График контроля</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm text-slate-700">
              <thead>
                <tr className="text-xs uppercase tracking-[0.18em] text-slate-500">
                  <th className="px-3 py-3 sm:px-4">Параметр</th>
                  <th className="px-3 py-3 sm:px-4">Точка</th>
                  <th className="px-3 py-3 sm:px-4">Периодичность</th>
                  <th className="px-3 py-3 sm:px-4">Лаборатория</th>
                  <th className="px-3 py-3 sm:px-4">Следующий срок</th>
                  <th className="px-3 py-3 sm:px-4">Статус</th>
                </tr>
              </thead>
              <tbody>
                {monitoringPoints.map((item) => (
                  <tr key={item.id} className="rounded-3xl bg-slate-50 hover:bg-white transition">
                    <td className="px-3 py-4 sm:px-4">{item.parameter}</td>
                    <td className="px-3 py-4 sm:px-4">{item.point}</td>
                    <td className="px-3 py-4 sm:px-4">{item.frequency}</td>
                    <td className="px-3 py-4 sm:px-4">{item.laboratory}</td>
                    <td className="px-3 py-4 sm:px-4">{item.nextDue}</td>
                    <td className="px-3 py-4 sm:px-4">
                      <StatusBadge status={item.status}>{item.status}</StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
