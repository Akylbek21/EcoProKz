import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface DrawerProps {
  title: string
  description?: string
  open: boolean
  onClose: () => void
  children: ReactNode
  actions?: ReactNode
}

export function Drawer({ title, description, open, onClose, children, actions }: DrawerProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-sm">
      <button type="button" aria-label="Закрыть drawer" className="absolute inset-0 cursor-default" onClick={onClose} />
      <aside className="fade-in relative flex h-full w-full max-w-[640px] flex-col border-l border-slate-200 bg-white shadow-2xl">
        <div className="border-b border-slate-200 bg-[#F8FAFC] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xl font-semibold text-[#0B1F33]">{title}</p>
              {description ? <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p> : null}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
        {actions ? <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-slate-200 bg-white px-6 py-4">{actions}</div> : null}
      </aside>
    </div>
  )
}
