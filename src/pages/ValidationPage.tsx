import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, CheckCircle, FileText, RefreshCcw, ShieldAlert } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { useAppContext } from '../app/AppContext'

const recommendations = [
  'Проверить актуальность справочника ПДК перед промышленной выгрузкой.',
  'Прикрепить ситуационную схему объекта для полного пакета документов.',
  'Согласовать методику сварочного поста с методологом.',
  'Подготовить журнал версий для передачи клиенту.',
]

export default function ValidationPage() {
  const navigate = useNavigate()
  const { validationIssues, addDocument, showToast } = useAppContext()
  const [fixed, setFixed] = useState(false)
  const errors = fixed ? [] : validationIssues.filter((issue) => issue.type === 'error')
  const warnings = validationIssues.filter((issue) => issue.type === 'warning')
  const readiness = fixed ? 96 : 78

  const handleFix = () => {
    setFixed(true)
    showToast('Ошибки исправлены в демо-режиме')
  }

  const handleDocument = () => {
    addDocument({
      id: `doc-${Date.now()}`,
      title: 'Проект НДВ',
      type: 'PDF',
      projectId: 'project-1',
      version: '1.3',
      status: 'Сформирован',
      createdAt: new Date().toISOString().slice(0, 10),
      author: 'Алия Касым',
    })
    showToast('Документ сформирован в демо-режиме')
    navigate('/documents')
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Проверка проекта" description="Автоматизированный аудит готовности проекта, критических ошибок и методологических рисков." />

      <section className="grid gap-5 xl:grid-cols-[0.9fr_1.4fr]">
        <div className="app-card p-6">
          <div className="flex items-center gap-5">
            <div
              className="grid h-36 w-36 place-items-center rounded-full"
              style={{ background: `conic-gradient(#0F766E ${readiness * 3.6}deg, #E2E8F0 0deg)` }}
            >
              <div className="grid h-28 w-28 place-items-center rounded-full bg-white">
                <div className="text-center">
                  <p className="text-3xl font-semibold text-[#0B1F33]">{readiness}%</p>
                  <p className="text-xs text-slate-500">готовность</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-lg font-semibold text-[#0B1F33]">NDV-2026-084</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Проверка проекта НДВ для Производственная база №1.</p>
              <div className="mt-4 inline-flex rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800">Демо-режим</div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-red-50 p-4 text-center">
              <p className="text-2xl font-semibold text-red-700">{errors.length}</p>
              <p className="mt-1 text-xs text-red-700">критические</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4 text-center">
              <p className="text-2xl font-semibold text-amber-700">{warnings.length}</p>
              <p className="mt-1 text-xs text-amber-700">предупреждения</p>
            </div>
            <div className="rounded-2xl bg-blue-50 p-4 text-center">
              <p className="text-2xl font-semibold text-blue-700">{recommendations.length}</p>
              <p className="mt-1 text-xs text-blue-700">рекомендации</p>
            </div>
          </div>
        </div>

        <div className="app-card p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#0B1F33]">Действия проверки</p>
              <p className="mt-1 text-sm text-slate-500">Исправление и повторный аудит работают в демо-режиме.</p>
            </div>
            <ShieldAlert className="h-6 w-6 text-[#0F766E]" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <button type="button" onClick={handleFix} className="btn-primary">Исправить</button>
            <button type="button" onClick={() => showToast('Проверка повторно выполнена в демо-режиме')} className="btn-secondary">
              <RefreshCcw className="h-4 w-4" /> Повторить
            </button>
            <button type="button" onClick={handleDocument} className="btn-secondary">
              <FileText className="h-4 w-4" /> Документ
            </button>
          </div>
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            Архитектура проверки готова для подключения методологических правил, справочников и backend-валидации.
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <div className="app-card p-6">
          <div className="mb-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <p className="text-lg font-semibold text-[#0B1F33]">Критические ошибки</p>
          </div>
          <div className="space-y-3">
            {errors.map((issue) => (
              <div key={issue.id} className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <p>{issue.message}</p>
                <button type="button" onClick={handleFix} className="mt-3 rounded-xl bg-red-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700">Исправить</button>
              </div>
            ))}
            {errors.length === 0 ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                <CheckCircle className="mb-2 h-5 w-5" /> Критические ошибки исправлены.
              </div>
            ) : null}
          </div>
        </div>

        <div className="app-card p-6">
          <div className="mb-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <p className="text-lg font-semibold text-[#0B1F33]">Предупреждения</p>
          </div>
          <div className="space-y-3">
            {warnings.map((issue) => (
              <div key={issue.id} className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{issue.message}</div>
            ))}
          </div>
        </div>

        <div className="app-card p-6">
          <div className="mb-4 flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-blue-600" />
            <p className="text-lg font-semibold text-[#0B1F33]">Рекомендации</p>
          </div>
          <div className="space-y-3">
            {recommendations.map((item) => (
              <div key={item} className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">{item}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
