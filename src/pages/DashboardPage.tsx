import { ArrowUpRight, BarChart3, Building2, ClipboardList, Database, Factory, FileSearch, FileText, Globe, Layers, Leaf, ShieldCheck, Sparkles, TrendingUp, Wind } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PageHeader } from '../components/PageHeader'
import { StatCard } from '../components/StatCard'
import { ValidationList } from '../components/ValidationList'
import { ModuleCard } from '../components/ModuleCard'
import { useAppContext } from '../app/AppContext'

const projectSeries = [
  { name: 'НДВ', value: 18, color: '#0F766E' },
  { name: 'СЗЗ', value: 12, color: '#2563EB' },
  { name: 'РООС', value: 9, color: '#16A34A' },
  { name: 'ОВОС', value: 8, color: '#F59E0B' },
  { name: 'ПУО', value: 7, color: '#0F766E' },
  { name: 'ПЭК', value: 6, color: '#2563EB' },
]

const calculationTrend = [
  { name: '01 Июн', value: 8 },
  { name: '05 Июн', value: 18 },
  { name: '10 Июн', value: 28 },
  { name: '15 Июн', value: 48 },
  { name: '20 Июн', value: 70 },
  { name: '25 Июн', value: 92 },
  { name: '30 Июн', value: 126 },
]

const projectStatus = [
  { name: 'Черновик', count: 6, color: '#64748B' },
  { name: 'Проверка', count: 12, color: '#7C3AED' },
  { name: 'Готово', count: 29, color: '#16A34A' },
  { name: 'Ошибка', count: 3, color: '#DC2626' },
]

const activityFeed = [
  'Создан расчет НДВ для Производственная база №1',
  'Сформирован PDF проект НДВ',
  'Добавлен объект Лаборатория контроля №2',
  'Исправлена ошибка в проекте SZZ-2026-021',
  'Обновлен справочник веществ',
]

const modules = [
  { title: 'НДВ', href: '/ndv', icon: <Wind className="h-5 w-5" />, description: 'Нормативы допустимых выбросов и таблицы источников.', projects: 18, progress: 82, status: 'Готов к MVP', accent: 'from-[#0F766E] to-[#16A34A]' },
  { title: 'СЗЗ', href: '/szz', icon: <ShieldCheck className="h-5 w-5" />, description: 'Санитарно-защитные зоны, контрольные точки и обоснования.', projects: 12, progress: 68, status: 'Демо-режим', accent: 'from-[#2563EB] to-[#0F766E]' },
  { title: 'РООС', href: '/roos', icon: <ClipboardList className="h-5 w-5" />, description: 'Раздел охраны окружающей среды для строительных проектов.', projects: 9, progress: 61, status: 'В разработке', accent: 'from-[#0B1F33] to-[#2563EB]' },
  { title: 'ОВОС', href: '/ovos', icon: <Layers className="h-5 w-5" />, description: 'Матрицы воздействия, альтернативы и меры снижения.', projects: 8, progress: 54, status: 'Требует методолога', accent: 'from-[#F59E0B] to-[#0F766E]' },
  { title: 'ПУО', href: '/puo', icon: <Database className="h-5 w-5" />, description: 'Отходы, коды, места накопления и контрагенты.', projects: 7, progress: 70, status: 'Демо-режим', accent: 'from-[#0F766E] to-[#2563EB]' },
  { title: 'ПЭК', href: '/pek', icon: <FileSearch className="h-5 w-5" />, description: 'Графики контроля, точки мониторинга и лаборатории.', projects: 6, progress: 63, status: 'Готов к MVP', accent: 'from-[#16A34A] to-[#0F766E]' },
  { title: 'Шум', href: '/noise', icon: <BarChart3 className="h-5 w-5" />, description: 'Акустические расчеты, контрольные точки и нормативы.', projects: 4, progress: 48, status: 'В разработке', accent: 'from-[#2563EB] to-[#0B1F33]' },
  { title: 'Климат', href: '/climate', icon: <Globe className="h-5 w-5" />, description: 'Парниковые газы, CO2-эквивалент и потенциал снижения.', projects: 3, progress: 42, status: 'Демо-режим', accent: 'from-[#0F766E] to-[#16A34A]' },
]

export default function DashboardPage() {
  const { validationIssues } = useAppContext()

  return (
    <div className="space-y-8">
      <PageHeader title="Главная" description="Операционный центр EcoCalc KZ для экологических расчетов, проектов и документов." />

      <section className="grid gap-5 xl:grid-cols-[1.6fr_0.75fr]">
        <div className="overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1F33] via-[#0D3D45] to-[#0F766E] p-7 text-white shadow-panel">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-100">
                Республика Казахстан · GovTech ready
              </div>
              <h2 className="mt-5 text-4xl font-semibold tracking-normal">EcoCalc KZ</h2>
              <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-100">Цифровая платформа экологического проектирования Республики Казахстан</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-white/10 px-4 py-2 text-slate-100">Подготовка к NCALayer</span>
                <span className="rounded-full bg-white/10 px-4 py-2 text-slate-100">Подготовка к eLicense</span>
                <span className="rounded-full bg-white/10 px-4 py-2 text-slate-100">История версий</span>
              </div>
            </div>
            <Leaf className="hidden h-24 w-24 text-emerald-200/60 lg:block" />
          </div>
        </div>
        <div className="app-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Готовность системы MVP</p>
              <p className="mt-3 text-4xl font-semibold text-[#0B1F33]">72%</p>
            </div>
            <span className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-800">Демо-режим</span>
          </div>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#16A34A]" style={{ width: '72%' }} />
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-600">Интерфейс готов для презентации инвестору, экологической компании, лаборатории и предприятию.</p>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-3">
        <StatCard title="Компании" value={18} description="Партнеров в платформе" delta="+5" icon={<Building2 className="h-5 w-5" />} />
        <StatCard title="Объекты" value={42} description="Производственных площадок" delta="+12%" tone="blue" accent="from-[#2563EB] to-[#0F766E]" icon={<Factory className="h-5 w-5" />} />
        <StatCard title="Расчеты" value={126} description="Демонстрационный объем" delta="+18%" icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard title="Проекты в работе" value={9} description="Активных задач" delta="+3" tone="blue" accent="from-[#2563EB] to-[#0B1F33]" icon={<ArrowUpRight className="h-5 w-5" />} />
        <StatCard title="Ошибки" value={3} description="Требуют правок" delta="-2" tone="red" accent="from-[#DC2626] to-[#F59E0B]" icon={<Sparkles className="h-5 w-5" />} />
        <StatCard title="Готовые документы" value={57} description="Сформировано в демо" delta="+9" icon={<FileText className="h-5 w-5" />} />
      </div>

      <section className="space-y-5">
        <div>
          <p className="text-xl font-semibold text-[#0B1F33]">Модули платформы</p>
          <p className="mt-1 text-sm text-slate-500">Витрина ключевых расчетных контуров EcoCalc KZ</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
          {modules.map((module) => (
            <ModuleCard
              key={module.title}
              title={module.title}
              description={module.description}
              details="Методики, справочники, проверка и экспорт документов работают в демо-режиме."
              status={module.status}
              icon={module.icon}
              projects={module.projects}
              progress={module.progress}
              accent={module.accent}
              action={<Link to={module.href} className="btn-primary w-full">Открыть модуль</Link>}
            />
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <div className="app-card p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#0B1F33]">Проекты по модулям</p>
              <p className="mt-1 text-sm text-slate-500">Суммарное распределение активных расчетов</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-slate-400" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectSeries} margin={{ top: 10, right: 0, left: -16, bottom: 0 }}>
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#475569' }} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#10b981">
                    {projectSeries.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-[20px] border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="text-sm font-semibold text-[#0B1F33]">Статус проектов</p>
              <div className="mt-6 space-y-4">
                {projectStatus.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-700">{item.name}</span>
                    </div>
                    <p className="font-semibold text-[#0B1F33]">{item.count}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-7 h-64 rounded-[20px] border border-slate-200 bg-[#F8FAFC] p-5">
            <p className="text-sm font-semibold text-[#0B1F33]">Динамика расчетов за месяц</p>
            <div className="mt-4 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={calculationTrend} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#475569' }} />
                  <Tooltip />
                  <Area dataKey="value" stroke="#16a34a" fill="url(#gradient)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <ValidationList issues={validationIssues} />
          <div className="app-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#0B1F33]">Последние действия</p>
                <p className="mt-1 text-sm text-slate-500">Журнал событий за последние дни</p>
              </div>
              <Sparkles className="h-5 w-5 text-emerald-600" />
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              {activityFeed.map((item) => (
                <li key={item} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
