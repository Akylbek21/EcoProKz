import { MapPin } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'

export default function SZZPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="СЗЗ"
        description="Макет санитарно-защитной зоны"
        actions={
          <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#16A34A] px-4 py-3 text-sm font-semibold text-white transition hover:from-[#115E59] hover:to-[#15835E]">
            Проверить проект
          </button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6 rounded-[32px] bg-panel p-6 shadow-panel">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Класс опасности объекта</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">3</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Предварительный размер СЗЗ</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">300 м</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Расстояние до жилой застройки</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">180 м</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Текущий статус</p>
              <StatusBadge status="На проверке">На проверке</StatusBadge>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="font-semibold text-slate-900">Факторы воздействия</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Промышленная зона</li>
                <li>Рядом жилые дома</li>
                <li>Атмосферные выбросы от котельной</li>
              </ul>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="font-semibold text-slate-900">Контрольные точки</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Точка 1 – 150 м</li>
                <li>Точка 2 – 300 м</li>
                <li>Точка 3 – 420 м</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[32px] bg-white p-6 shadow-panel">
            <div className="mb-5 flex items-center gap-3 text-slate-900">
              <MapPin className="h-5 w-5 text-blue-600" />
              <p className="text-lg font-semibold">Схема зоны</p>
            </div>
            <div className="h-[320px] rounded-[32px] bg-slate-100 p-6 text-center text-sm text-slate-500">
              Карта-схема placeholder
            </div>
          </div>
          <div className="rounded-[32px] bg-slate-50 p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Рекомендации</p>
            <p className="mt-3 text-sm text-slate-700">Необходимо уточнить расчет санитарной зоны после анализа источников выбросов и смоделировать влияние на жилую застройку.</p>
          </div>
          <button className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Сохранить результаты</button>
        </div>
      </div>
    </div>
  )
}
