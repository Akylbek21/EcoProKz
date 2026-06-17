import { Droplet, Leaf } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'

export default function ROOSPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="РООС"
        description="Оценка выбросов и отходов строительства"
        actions={
          <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#0F766E] px-4 py-3 text-sm font-semibold text-white transition hover:from-[#1D4ED8] hover:to-[#115E59]">
            Подготовить отчет
          </button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6 rounded-[32px] bg-panel p-6 shadow-panel">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Описание объекта</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">Производственная площадка с котельной и цехом металлообработки.</p>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Водопотребление</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">85 м³/сут</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Выбросы техники</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Экскаватор: 0.24 т CO₂</li>
                <li>Самосвал: 0.18 т CO₂</li>
                <li>Автокран: 0.12 т CO₂</li>
              </ul>
            </div>
            <div className="rounded-[28px] bg-slate-50 p-6">
              <p className="text-sm text-slate-500">Отходы строительства</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Песок: 12 т</li>
                <li>Грунт: 5 т</li>
                <li>Строительный мусор: 2 т</li>
              </ul>
            </div>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Природоохранные мероприятия</p>
            <p className="mt-3 text-sm text-slate-700">Установка временных заграждений, организация системы контроля выбросов и водоочистки.</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Текущий статус</p>
            <StatusBadge status="В работе">В работе</StatusBadge>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[32px] bg-white p-6 shadow-panel">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <Leaf className="h-5 w-5 text-emerald-600" />
              <p className="text-lg font-semibold">Экологические блоки</p>
            </div>
            <div className="space-y-4 text-sm text-slate-700">
              <div className="rounded-[24px] bg-slate-50 p-4">Шумовой контроль</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Контроль воздуха</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Работа с отходами</div>
            </div>
          </div>
          <div className="rounded-[32px] bg-white p-6 shadow-panel">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <Droplet className="h-5 w-5 text-blue-600" />
              <p className="text-lg font-semibold">Водопотребление</p>
            </div>
            <p className="text-sm text-slate-700">Рациональное потребление воды и требования по очистке сточных вод.</p>
          </div>
          <button className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Сохранить данные РООС</button>
        </div>
      </div>
    </div>
  )
}
