import { Download, MoreHorizontal } from 'lucide-react'
import type { DocumentItem } from '../types'

export function DocumentCard({ document, onAction }: { document: DocumentItem; onAction: () => void }) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{document.title}</h3>
          <p className="mt-2 text-sm text-slate-500">{document.type} • {document.version}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mb-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
        <div>Проект: {document.projectId}</div>
        <div>Автор: {document.author}</div>
        <div>Дата: {document.createdAt}</div>
        <div>Статус: <span className="font-semibold text-slate-900">{document.status}</span></div>
      </div>
      <button
        type="button"
        onClick={onAction}
        className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
      >
        <Download className="h-4 w-4" />
        Скачать
      </button>
    </div>
  )
}
