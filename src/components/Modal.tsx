import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
  actions?: ReactNode
}

export function Modal({ title, open, onClose, children, actions }: ModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 px-4 py-6 backdrop-blur-sm">
      <div className="fade-in w-full max-w-xl overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#F8FAFC] px-6 py-5">
          <p className="text-lg font-semibold text-[#0B1F33]">{title}</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-5 px-6 py-6">{children}</div>
        {actions ? <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-white px-6 py-4">{actions}</div> : null}
      </div>
    </div>
  )
}
