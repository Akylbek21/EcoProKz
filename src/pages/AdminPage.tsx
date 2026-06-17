import { ShieldCheck, SlidersHorizontal, Users2 } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { useAppContext } from '../app/AppContext'
import type { User } from '../types'

export default function AdminPage() {
  const { users, auditLogs } = useAppContext()

  return (
    <div className="space-y-6">
      <PageHeader title="Администрирование" description="Кабинет администратора и управление системой" />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="rounded-3xl bg-slate-50 p-6">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <Users2 className="h-5 w-5 text-brand-600" />
              <p className="text-lg font-semibold">Пользователи и роли</p>
            </div>
            <div className="space-y-4 text-sm text-slate-700">
              {users.map((user: User) => (
                <div key={user.id} className="rounded-3xl bg-white p-4 shadow-sm">
                  <p className="font-semibold text-slate-900">{user.name}</p>
                  <p>{user.email} • {user.role}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <p className="text-lg font-semibold">Роли и доступы</p>
            </div>
            <p className="text-sm text-slate-700">Управление правами для экологов, клиентов и администраторов.</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <SlidersHorizontal className="h-5 w-5 text-slate-600" />
              <p className="text-lg font-semibold">Настройки модулей</p>
            </div>
            <p className="text-sm text-slate-700">Включение/выключение модулей без backend для демо.</p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="mb-4 text-lg font-semibold text-slate-900">Журнал действий</p>
            <div className="space-y-3 text-sm text-slate-700">
              {auditLogs.map((log) => (
                <div key={log.id} className="rounded-3xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">{log.user}</p>
                  <p>{log.action}</p>
                  <p className="mt-1 text-xs text-slate-500">{log.date}</p>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">Обновить настройки</button>
        </div>
      </div>
    </div>
  )
}
