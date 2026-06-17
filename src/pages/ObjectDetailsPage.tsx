import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, FileText, MapPin } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { ModuleCard } from '../components/ModuleCard'
import { useAppContext } from '../app/AppContext'

export default function ObjectDetailsPage() {
  const { objectId } = useParams()
  const navigate = useNavigate()
  const { objects, companies, projects } = useAppContext()
  const object = objects.find((item) => item.id === objectId)

  const company = companies.find((companyItem) => companyItem.id === object?.companyId)
  const objectProjects = useMemo(
    () => projects.filter((project) => project.objectId === objectId),
    [projects, objectId],
  )

  if (!object) {
    return <div className="rounded-[28px] border border-slate-200 bg-white p-10 text-slate-600">Объект не найден</div>
  }

  return (
    <div className="space-y-6">
      <PageHeader title={object.name} description="Все данные по объекту и доступные модули" />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">Основная карточка объекта</p>
                <p className="mt-1 text-sm text-slate-500">Ключевые параметры и статус</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{object.status}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Компания</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{company?.name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Адрес</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{object.address}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Регион</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{object.region}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Координаты</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{object.coordinates}</p>
              </div>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <ModuleCard title="НДВ" description="Сформировать расчет выбросов для объекта" details="Формула НДВ и отчетность" status={object.hasNDV ? 'Доступно' : 'Нет'} action={<button type="button" onClick={() => navigate('/ndv')} className="rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">Создать НДВ</button>} />
            <ModuleCard title="СЗЗ" description="Оценка санитарно-защитной зоны" details="Оценка параметров и санитарной зоны" status={object.hasSZZ ? 'Доступно' : 'Нет'} action={<button type="button" onClick={() => navigate('/szz')} className="rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-600">Открыть СЗЗ</button>} />
            <ModuleCard title="РООС" description="Оценка риска воздействия на окружающую среду" details="Расчет выбросов и прогноз влияния" status="Доступно" action={<button type="button" onClick={() => navigate('/roos')} className="rounded-2xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600">Открыть РООС</button>} />
            <ModuleCard title="ОВОС" description="Комплексная экологическая оценка" details="Экологическая матрица и мероприятия" status="Доступно" action={<button type="button" onClick={() => navigate('/ovos')} className="rounded-2xl bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-900">Открыть ОВОС</button>} />
            <ModuleCard title="ПУО" description="Программа управления отходами" details="Отходы, накопление, передача и контрагенты" status="Доступно" action={<button type="button" onClick={() => navigate('/puo')} className="rounded-2xl bg-amber-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-amber-600">Создать ПУО</button>} />
            <ModuleCard title="ПЭК" description="Производственный экологический контроль" details="График мониторинга, лаборатории и отчетность" status={object.hasPEK ? 'Доступно' : 'Нужно настроить'} action={<button type="button" onClick={() => navigate('/pek')} className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700">Создать ПЭК</button>} />
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3 text-slate-900">
              <FileText className="h-5 w-5 text-sky-600" />
              <p className="text-lg font-semibold">Последние расчеты</p>
            </div>
            <div className="space-y-4 text-sm text-slate-700">
              {objectProjects.map((project) => (
                <div key={project.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{project.number}</p>
                      <p>{project.type}</p>
                    </div>
                    <span className="text-sm text-slate-500">{project.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <MapPin className="h-5 w-5 text-brand-600" />
              <p className="text-lg font-semibold">Источники воздействия</p>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Котельная</p>
                <p>Организованный источник, 18 м</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Сварочный пост</p>
                <p>Неорганизованный источник, 2.5 м</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Участок погрузки</p>
                <p>Неорганизованный источник, 3.0 м</p>
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3 text-slate-900">
              <ArrowRight className="h-5 w-5 text-emerald-600" />
              <p className="text-lg font-semibold">Документы объекта</p>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="rounded-3xl bg-slate-50 p-4">Ситуационная схема</div>
              <div className="rounded-3xl bg-slate-50 p-4">Технико-экономическое обоснование</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
