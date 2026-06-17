import { Briefcase, Download, FolderOpen, MessageSquare, Upload } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'
import { useAppContext } from '../app/AppContext'

const clientStatuses = ['Документы ожидаются', 'Эколог проверяет', 'Проект готовится', 'Нужно согласование', 'Готово к скачиванию']

export default function ClientCabinetPage() {
  const { objects, projects, showToast } = useAppContext()

  return (
    <div className="space-y-6">
      <PageHeader title="Кабинет клиента" description="Простой кабинет без сложных расчетов: объекты, проекты, загрузки, замечания и готовые документы." />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="app-card p-6">
            <div className="mb-5 flex items-center gap-3 text-[#0B1F33]">
              <Briefcase className="h-5 w-5 text-[#2563EB]" />
              <p className="text-lg font-semibold">Мои объекты</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {objects.slice(0, 4).map((object) => (
                <div key={object.id} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                  <p className="font-semibold text-[#0B1F33]">{object.name}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{object.address}</p>
                  <div className="mt-3"><StatusBadge status="В работе">Проект готовится</StatusBadge></div>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card p-6">
            <div className="mb-5 flex items-center gap-3 text-[#0B1F33]">
              <FolderOpen className="h-5 w-5 text-[#0F766E]" />
              <p className="text-lg font-semibold">Мои проекты</p>
            </div>
            <div className="space-y-3">
              {projects.map((project, index) => (
                <div key={project.id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-[#0B1F33]">{project.number}</p>
                    <p className="mt-1 text-sm text-slate-500">{project.type} · дедлайн {project.deadline}</p>
                  </div>
                  <span className="rounded-full bg-[#EEF3F0] px-3 py-1.5 text-xs font-bold text-[#0F766E]">{clientStatuses[index % clientStatuses.length]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <Upload className="h-5 w-5 text-[#2563EB]" />
              <p className="text-lg font-semibold">Что нужно загрузить</p>
            </div>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Ситуационная схема объекта</div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Разрешение на эмиссии</div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Реквизиты компании</div>
            </div>
            <button type="button" onClick={() => showToast('Загрузка документа открыта в демо-режиме')} className="btn-primary mt-5 w-full">
              <Upload className="h-4 w-4" /> Загрузить документ
            </button>
          </div>

          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <MessageSquare className="h-5 w-5 text-slate-600" />
              <p className="text-lg font-semibold">Замечания эколога</p>
            </div>
            <p className="text-sm leading-6 text-slate-600">Пожалуйста, прикрепите ситуационную схему и подтвердите режим работы объекта. Расчеты находятся на проверке.</p>
            <button type="button" onClick={() => showToast('Сообщение экологу создано в демо-режиме')} className="btn-secondary mt-5 w-full">Написать экологу</button>
          </div>

          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <Download className="h-5 w-5 text-[#0F766E]" />
              <p className="text-lg font-semibold">Готовые документы</p>
            </div>
            <p className="text-sm leading-6 text-slate-600">Проект НДВ и таблица выбросов будут доступны после финальной проверки экологом.</p>
            <button type="button" onClick={() => showToast('Документ скачан в демо-режиме')} className="btn-secondary mt-5 w-full">
              <Download className="h-4 w-4" /> Скачать готовый документ
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
