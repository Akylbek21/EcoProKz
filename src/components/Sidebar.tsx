import { Link, useLocation } from 'react-router-dom'
import {
  Building2,
  ClipboardList,
  Database,
  Factory,
  FileSearch,
  FileText,
  Globe,
  LayoutDashboard,
  Layers,
  ListChecks,
  MapPin,
  ShieldCheck,
  Users,
  Wind,
  X,
} from 'lucide-react'

const groups = [
  {
    label: 'Основное',
    items: [
      { label: 'Главная', href: '/', icon: LayoutDashboard },
      { label: 'Компании', href: '/companies', icon: Building2 },
      { label: 'Объекты', href: '/objects', icon: Factory },
      { label: 'Проекты', href: '/projects', icon: ClipboardList },
    ],
  },
  {
    label: 'Модули',
    items: [
      { label: 'НДВ', href: '/ndv', icon: Wind },
      { label: 'СЗЗ', href: '/szz', icon: ShieldCheck },
      { label: 'РООС', href: '/roos', icon: ListChecks },
      { label: 'ОВОС', href: '/ovos', icon: Layers },
      { label: 'ПУО', href: '/puo', icon: ClipboardList },
      { label: 'ПЭК', href: '/pek', icon: FileSearch },
      { label: 'Шум', href: '/noise', icon: FileText },
      { label: 'Климат', href: '/climate', icon: Globe },
    ],
  },
  {
    label: 'Управление',
    items: [
      { label: 'Справочники', href: '/references', icon: Database },
      { label: 'Проверка', href: '/validation', icon: ShieldCheck },
      { label: 'Документы', href: '/documents', icon: FileText },
      { label: 'Администрирование', href: '/admin', icon: Users },
    ],
  },
]

function SidebarItem({ item, active, onNavigate }: { item: any; active: boolean; onNavigate?: () => void }) {
  const Icon = item.icon
  return (
    <Link
      to={item.href}
      onClick={onNavigate}
      className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${
        active
          ? 'bg-gradient-to-r from-[#0F766E] to-[#16A34A] text-white shadow-lg shadow-emerald-950/20'
          : 'text-slate-300 hover:bg-white/10 hover:text-white'
      }`}
    >
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${active ? 'bg-white/15 text-white' : 'bg-white/5 text-slate-300 group-hover:bg-white/10'}`}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span>{item.label}</span>
    </Link>
  )
}

interface SidebarProps {
  mobileOpen?: boolean
  onClose?: () => void
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <div className="flex h-full flex-col gap-6 bg-[#0B1F33] px-5 py-6 text-slate-200">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-950/35 px-3 py-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#16A34A] text-lg font-bold text-white shadow-lg">
              E
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">EcoCalc KZ</p>
              <p className="text-xs text-slate-400">Экологическая платформа РК</p>
            </div>
          </div>
          {onClose ? (
            <button type="button" onClick={onClose} className="rounded-xl bg-white/10 p-2 text-white lg:hidden">
              <X className="h-5 w-5" />
            </button>
          ) : null}
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-5 text-slate-400">
          ERP/GovTech контур для НДВ, СЗЗ, РООС, ОВОС, ПУО и ПЭК. Подготовка к eLicense и NCALayer.
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto pr-1">
        {groups.map((group) => (
          <div key={group.label} className="space-y-2.5">
            <p className="px-2 text-[11px] font-bold uppercase tracking-[0.24em] text-slate-500">{group.label}</p>
            <div className="space-y-1">
              {group.items.map((item) => (
                <SidebarItem
                  key={item.label}
                  item={item}
                  active={currentPath === item.href || (item.href !== '/' && currentPath.startsWith(`${item.href}/`))}
                  onNavigate={onClose}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-emerald-300" />
          <p className="text-xs font-semibold text-slate-200">MVP demo · Республика Казахстан</p>
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-500">Журнал действий, история версий и архитектура ЭЦП подготовлены для 2 этапа.</p>
      </div>
    </div>
  )
}

export function Sidebar({ mobileOpen = false, onClose }: SidebarProps) {
  return (
    <>
      <aside className="hidden w-80 shrink-0 border-r border-slate-900/10 lg:block">
        <SidebarContent />
      </aside>
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Закрыть меню" className="absolute inset-0 bg-slate-950/50" onClick={onClose} />
          <aside className="relative h-full w-[86vw] max-w-80 shadow-2xl">
            <SidebarContent onClose={onClose} />
          </aside>
        </div>
      ) : null}
    </>
  )
}
