import { useMemo } from 'react'
import { Download, FileSpreadsheet, FileText, FolderDown, History, PenTool } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { useAppContext } from '../app/AppContext'
import type { DocumentItem } from '../types'
import { DataTable } from '../components/DataTable'
import { StatusBadge } from '../components/StatusBadge'

export default function DocumentsPage() {
  const { documents, showToast } = useAppContext()

  const columns = useMemo(
    () => [
      { header: 'Название документа', accessor: 'title' },
      { header: 'Тип', accessor: 'type' },
      { header: 'Проект', accessor: 'projectId' },
      { header: 'Версия', accessor: 'version' },
      { header: 'Статус', accessor: 'status', render: (row: DocumentItem) => <StatusBadge status={row.status}>{row.status}</StatusBadge> },
      { header: 'Дата формирования', accessor: 'createdAt' },
      { header: 'Автор', accessor: 'author' },
    ],
    [],
  )

  return (
    <div className="space-y-6">
      <PageHeader title="Документы" description="Электронный архив проектов, версий, выгрузок Word/PDF/Excel и подготовки к ЭЦП." />

      <section className="grid gap-5 md:grid-cols-3">
        {documents.slice(0, 3).map((document) => (
          <div key={document.id} className="app-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B1F33] to-[#0F766E] text-white">
                <FileText className="h-5 w-5" />
              </div>
              <StatusBadge status={document.status}>{document.status}</StatusBadge>
            </div>
            <p className="mt-5 text-lg font-semibold text-[#0B1F33]">{document.title}</p>
            <p className="mt-2 text-sm text-slate-500">{document.type} · версия {document.version} · {document.createdAt}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={() => showToast('Документ сформирован в демо-режиме')} className="btn-secondary h-10 px-3 text-xs">
                <Download className="h-3.5 w-3.5" /> Скачать
              </button>
              <button type="button" onClick={() => showToast('История версий открыта в демо-режиме')} className="btn-secondary h-10 px-3 text-xs">
                <History className="h-3.5 w-3.5" /> История
              </button>
            </div>
          </div>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0B1F33]">Архив документов</p>
              <p className="mt-1 text-sm text-slate-500">Сформированные документы, версии и действия в демо-режиме</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => showToast('Документ сформирован в демо-режиме')} className="btn-primary">Word</button>
              <button type="button" onClick={() => showToast('Документ сформирован в демо-режиме')} className="rounded-xl bg-[#0B1F33] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800">PDF</button>
              <button type="button" onClick={() => showToast('Excel выгружен в демо-режиме')} className="btn-secondary">
                <FileSpreadsheet className="h-4 w-4" /> Excel
              </button>
            </div>
          </div>
          <DataTable
            columns={columns}
            data={documents}
            statusKey="status"
            onAction={() => (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => showToast('Документ сформирован в демо-режиме')} className="rounded-xl bg-[#0B1F33] px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800">
                  Скачать
                </button>
                <button type="button" onClick={() => showToast('История версий открыта в демо-режиме')} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50">
                  История
                </button>
                <button type="button" disabled className="cursor-not-allowed rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-400">
                  Подписать ЭЦП · 2 этап
                </button>
              </div>
            )}
          />
        </div>

        <div className="space-y-5">
          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <PenTool className="h-5 w-5 text-[#0F766E]" />
              <p className="text-lg font-semibold">ЭЦП НУЦ РК / NCALayer</p>
            </div>
            <StatusBadge status="Архитектура готова">Архитектура готова</StatusBadge>
            <p className="mt-4 text-sm leading-6 text-slate-600">Подписание ЭЦП и интеграция с NCALayer планируются во 2 этапе. UI уже показывает будущий контур подписания и истории версий.</p>
          </div>
          <div className="app-card p-6">
            <div className="mb-4 flex items-center gap-3 text-[#0B1F33]">
              <FolderDown className="h-5 w-5 text-[#2563EB]" />
              <p className="text-lg font-semibold">Статусы архива</p>
            </div>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Черновик: 1 документ</div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Сформирован: 4 документа</div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Отправлен на подпись: 1 документ</div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4">Подписан: 1 документ</div>
            </div>
          </div>
          <div className="rounded-[20px] border border-blue-200 bg-blue-50 p-6 text-sm leading-6 text-blue-800">
            История версий и журнал действий подготовлены для подключения backend-аудита.
          </div>
        </div>
      </div>
    </div>
  )
}
