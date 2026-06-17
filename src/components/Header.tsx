import { Bell, Menu, Search, Settings, UserCircle2 } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useAppContext } from '../app/AppContext'

const pageTitles: Record<string, string> = {
  '/': 'Главная',
  '/companies': 'Компании',
  '/objects': 'Объекты',
  '/projects': 'Проекты',
  '/ndv': 'Расчет НДВ',
  '/szz': 'СЗЗ',
  '/roos': 'РООС',
  '/ovos': 'ОВОС',
  '/puo': 'ПУО',
  '/pek': 'ПЭК',
  '/noise': 'Шум',
  '/climate': 'Климат',
  '/references': 'Справочники',
  '/validation': 'Проверка проекта',
  '/documents': 'Документы',
  '/admin': 'Администрирование',
  '/client': 'Кабинет клиента',
}

interface HeaderProps {
  onMenuClick?: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAppContext()
  const location = useLocation()
  const basePath = `/${location.pathname.split('/')[1] || ''}`
  const title = pageTitles[location.pathname] ?? pageTitles[basePath] ?? 'EcoCalc KZ'

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] backdrop-blur lg:px-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Республика Казахстан · MVP demo</p>
            <h2 className="mt-1 text-2xl font-semibold text-[#0B1F33]">{title}</h2>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[260px] flex-1 xl:w-[340px] xl:flex-none">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Поиск по проектам, объектам, документам"
              className="h-11 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#0F766E] focus:ring-4 focus:ring-emerald-100"
            />
          </div>
          <button className="btn-secondary h-11 px-3">RU / KZ</button>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50">
            <Bell className="h-5 w-5" />
          </button>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50">
            <Settings className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-3 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F33] text-white">
              <UserCircle2 className="h-5 w-5" />
            </div>
            <div className="text-sm">
              <p className="font-semibold text-[#0B1F33]">{user?.name ?? 'Гость'}</p>
              <p className="text-xs text-slate-500">{user?.role ?? 'Роль'} · подготовка к NCALayer</p>
            </div>
          </div>
          {user ? (
            <button type="button" onClick={logout} className="rounded-xl bg-[#0B1F33] px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800">
              Выйти
            </button>
          ) : null}
        </div>
      </div>
    </header>
  )
}
