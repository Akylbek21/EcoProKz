import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowRight, FileText, MapPin, Users } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'
import { useAppContext } from '../app/AppContext'

export default function CompanyDetailsPage() {
  const { companyId } = useParams()
  const { companies, objects, projects } = useAppContext()
  const company = companies.find((item) => item.id === companyId)

  const companyObjects = useMemo(
    () => objects.filter((object) => object.companyId === companyId),
    [objects, companyId],
  )

  const historyProjects = useMemo(
    () => projects.filter((project) => project.companyId === companyId),
    [projects, companyId],
  )

  if (!company) {
    return <div className="rounded-[28px] border border-slate-200 bg-white p-10 text-slate-600">Компания не найдена</div>
  }

  return (
    <div className="space-y-6">
      <PageHeader title={company.name} description="Детальная информация о компании и проектах" />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Регион</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{company.region}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Статус</p>
                <StatusBadge status={company.status}>{company.status}</StatusBadge>
              </div>
              <div>
                <p className="text-sm text-slate-500">Контактное лицо</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{company.contactPerson}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Телефон</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{company.phone}</p>
              </div>
            </div>
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3 text-slate-900">
                <Users className="h-5 w-5 text-emerald-600" />
                <p className="text-lg font-semibold">Общая информация</p>
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                <p><span className="font-semibold text-slate-900">Юридический адрес:</span> {company.registrationAddress}</p>
                <p><span className="font-semibold text-slate-900">Фактический адрес:</span> {company.actualAddress}</p>
                <p><span className="font-semibold text-slate-900">Директор:</span> {company.director}</p>
                <p><span className="font-semibold text-slate-900">ОКЭД:</span> {company.oked}</p>
                <p><span className="font-semibold text-slate-900">Вид деятельности:</span> {company.activity}</p>
                <p><span className="font-semibold text-slate-900">Банковские реквизиты:</span> {company.bankDetails}</p>
              </div>
            </div>
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3 text-slate-900">
                <MapPin className="h-5 w-5 text-sky-600" />
                <p className="text-lg font-semibold">Объекты компании</p>
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                {companyObjects.map((object) => (
                  <div key={object.id} className="rounded-3xl bg-slate-50 p-4">
                    <p className="font-semibold text-slate-900">{object.name}</p>
                    <p>{object.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <FileText className="h-5 w-5 text-slate-600" />
              <p className="text-lg font-semibold">История проектов</p>
            </div>
            <div className="space-y-4 text-sm text-slate-600">
              {historyProjects.map((project) => (
                <div key={project.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{project.number}</p>
                      <p>{project.type} • {project.status}</p>
                    </div>
                    <p className="text-sm text-slate-500">{project.deadline}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <ArrowRight className="h-5 w-5 text-emerald-600" />
              <p className="text-lg font-semibold">Документы</p>
            </div>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Проект НДВ</p>
                <p>Сформирован: 2026-06-12</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">Таблица выбросов</p>
                <p>Черновик: 2026-06-14</p>
              </div>
            </div>
          </div>
          <Link
            to="/objects"
            className="block rounded-3xl bg-emerald-500 px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            Перейти к объектам компании
          </Link>
        </div>
      </div>
    </div>
  )
}
