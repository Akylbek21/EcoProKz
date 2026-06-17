import { CloudSun, Factory, Leaf } from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PageHeader } from '../components/PageHeader'
import { StatusBadge } from '../components/StatusBadge'

const greenhouseGases = [
  { gas: 'CO2', source: 'Котельная', tons: 184.2, factor: '56.1 кг/ГДж' },
  { gas: 'CH4', source: 'Склад топлива', tons: 0.41, factor: '0.003 кг/ГДж' },
  { gas: 'N2O', source: 'Котельная', tons: 0.12, factor: '0.0006 кг/ГДж' },
]

const trend = [
  { month: 'Янв', value: 13.4 },
  { month: 'Фев', value: 12.8 },
  { month: 'Мар', value: 15.1 },
  { month: 'Апр', value: 14.2 },
  { month: 'Май', value: 16.3 },
  { month: 'Июн', value: 15.7 },
]

export default function ClimatePage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Климат" description="Демо-модуль расчета парниковых газов и углеродного следа" />
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <Factory className="h-5 w-5 text-slate-500" />
              <p className="mt-4 text-sm text-slate-500">Выбросы CO2-экв.</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">188.6 т/год</p>
            </div>
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <CloudSun className="h-5 w-5 text-sky-600" />
              <p className="mt-4 text-sm text-slate-500">Источников</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">3</p>
            </div>
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <Leaf className="h-5 w-5 text-emerald-600" />
              <p className="mt-4 text-sm text-slate-500">Потенциал снижения</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">14%</p>
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">Парниковые газы</p>
            <div className="mt-5 overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm text-slate-700">
                <thead>
                  <tr className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    <th className="px-4 py-3">Газ</th>
                    <th className="px-4 py-3">Источник</th>
                    <th className="px-4 py-3">т/год</th>
                    <th className="px-4 py-3">Коэффициент</th>
                    <th className="px-4 py-3">Статус</th>
                  </tr>
                </thead>
                <tbody>
                  {greenhouseGases.map((item) => (
                    <tr key={item.gas} className="bg-slate-50 transition hover:bg-white">
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-slate-900">{item.gas}</td>
                      <td className="whitespace-nowrap px-4 py-4">{item.source}</td>
                      <td className="whitespace-nowrap px-4 py-4">{item.tons}</td>
                      <td className="whitespace-nowrap px-4 py-4">{item.factor}</td>
                      <td className="whitespace-nowrap px-4 py-4"><StatusBadge status="OK">OK</StatusBadge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">Динамика CO2-экв. за 6 месяцев</p>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="value" fill="#0F766E" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 rounded-[24px] bg-emerald-50 p-4 text-sm text-emerald-800">
            Рекомендация: заменить часть топлива на газ и обновить режимную карту котельной.
          </div>
        </div>
      </div>
    </div>
  )
}
