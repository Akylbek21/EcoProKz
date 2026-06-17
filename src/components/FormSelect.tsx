import type { SelectHTMLAttributes } from 'react'

export function FormSelect(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#0F766E] focus:ring-4 focus:ring-emerald-100"
    />
  )
}
