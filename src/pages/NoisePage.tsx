import { Activity, Radio, Volume2 } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'

const controlPoints = [
  { point: 'КТ-1: граница СЗЗ север', day: '54 дБА', night: '43 дБА', limit: '55 / 45 дБА', status: 'OK' },
  { point: 'КТ-2: жилая застройка', day: '57 дБА', night: '46 дБА', limit: '55 / 45 дБА', status: 'Warning' },
  { point: 'КТ-3: въезд на базу', day: '62 дБА', night: '48 дБА', limit: '65 / 55 дБА', status: 'OK' },
]

const equipment = [
  { name: 'Компрессорная установка', level: '92 дБА', hours: '1 800 ч/год' },
  { name: 'Погрузчик фронтальный', level: '86 дБА', hours: '2 200 ч/год' },
  { name: 'Вентиляционная шахта', level: '78 дБА', hours: '7 200 ч/год' },
]

export default function NoisePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Шум" description="Демонстрационная оценка акустического воздействия объекта" />
      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">Контрольные точки</p>
                <p className="mt-1 text-sm text-slate-500">Сравнение дневных и ночных уровней с нормативами</p>
              </div>
              <Volume2 className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm text-slate-700">
                <thead>
                  <tr className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    <th className="px-4 py-3">Точка</th>
                    <th className="px-4 py-3">День</th>
                    <th className="px-4 py-3">Ночь</th>
                    <th className="px-4 py-3">Норматив</th>
                    <th className="px-4 py-3">Статус</th>
                  </tr>
                </thead>
                <tbody>
                  {controlPoints.map((item) => (
                    <tr key={item.point} className="bg-slate-50 transition hover:bg-white">
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-slate-900">{item.point}</td>
                      <td className="whitespace-nowrap px-4 py-4">{item.day}</td>
                      <td className="whitespace-nowrap px-4 py-4">{item.night}</td>
                      <td className="whitespace-nowrap px-4 py-4">{item.limit}</td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <StatusBadge status={item.status}>{item.status}</StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Источники шума</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {equipment.map((item) => (
                <div key={item.name} className="rounded-[24px] bg-slate-50 p-5">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-900">{item.level}</p>
                  <p className="mt-2 text-sm text-slate-500">{item.hours}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <Activity className="h-5 w-5 text-sky-600" />
              <p className="text-lg font-semibold text-slate-900">Итог расчета</p>
            </div>
            <div className="space-y-4 text-sm text-slate-700">
              <div className="rounded-[24px] bg-slate-50 p-4">Максимальный дневной уровень: 62 дБА</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Максимальный ночной уровень: 48 дБА</div>
              <div className="rounded-[24px] bg-amber-50 p-4 text-amber-800">Требуется шумозащитное мероприятие для КТ-2.</div>
            </div>
          </div>
          <div className="rounded-[32px] border border-dashed border-slate-300 bg-slate-50 p-6">
            <div className="mb-5 flex items-center gap-3 text-slate-900">
              <Radio className="h-5 w-5 text-slate-600" />
              <p className="text-lg font-semibold">Акустическая схема</p>
            </div>
            <div className="grid h-72 place-items-center rounded-[28px] bg-white text-sm text-slate-500">
              Placeholder карты изолиний шума
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
