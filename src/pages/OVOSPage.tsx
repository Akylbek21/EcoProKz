import { Globe, Shield } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'

export default function OVOSPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="ОВОС"
        description="Макет оценки воздействия на окружающую среду"
        actions={
          <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#0F766E] px-4 py-3 text-sm font-semibold text-white transition hover:from-[#1D4ED8] hover:to-[#115E59]">
            Зафиксировать выводы
          </button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6 rounded-[32px] bg-panel p-6 shadow-panel">
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Описание деятельности</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">Проект расширения производственной базы с новой котельной и складом материалов.</p>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Характеристика территории</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">Промышленная зона с развитой инфраструктурой и рядом жилых кварталов.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-white p-6 shadow-sm">
              <p className="font-semibold text-slate-900">Матрица воздействий</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Атмосфера: Умеренное</li>
                <li>Вода: Низкое</li>
                <li>Почва: Умеренное</li>
                <li>Отходы: Среднее</li>
                <li>Шум: Высокое</li>
                <li>Социальная среда: Низкое</li>
              </ul>
            </div>
            <div className="rounded-[28px] bg-white p-6 shadow-sm">
              <p className="font-semibold text-slate-900">Альтернативы</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>Снижение мощности котельной</li>
                <li>Использование фильтров</li>
                <li>Оптимизация логистики</li>
              </ul>
            </div>
          </div>
          <div className="rounded-[28px] bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Мероприятия снижения воздействия</p>
            <p className="mt-3 text-sm text-slate-700">Установка энергосберегающего оборудования, организация мониторинга воздуха и контроль выбросов.</p>
          </div>
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="font-semibold text-slate-900">Выводы</p>
            <p className="mt-3 text-sm text-slate-700">Проект может быть согласован при внедрении дополнительных мер контроля и корректировке санитарной зоны.</p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[32px] bg-white p-6 shadow-panel">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <Globe className="h-5 w-5 text-brand-600" />
              <p className="text-lg font-semibold">Экологическая матрица</p>
            </div>
            <div className="grid gap-3 text-sm text-slate-700">
              <div className="rounded-[24px] bg-slate-50 p-4">Атмосфера</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Вода</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Почва</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Отходы</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Шум</div>
              <div className="rounded-[24px] bg-slate-50 p-4">Социальная среда</div>
            </div>
          </div>
          <div className="rounded-[32px] bg-slate-50 p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <Shield className="h-5 w-5 text-emerald-600" />
              <p className="text-lg font-semibold">Мероприятия защиты</p>
            </div>
            <p className="text-sm text-slate-700">Усилить режим контроля отходов, установить шумозащитные экраны и провести регулярный мониторинг.</p>
          </div>
          <button className="w-full rounded-2xl bg-brand-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-800">Сохранить ОВОС</button>
        </div>
      </div>
    </div>
  )
}
