import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, Database, Leaf, ShieldCheck } from 'lucide-react'
import { FormInput } from '../components/FormInput'
import { FormSelect } from '../components/FormSelect'
import { useAppContext } from '../app/AppContext'
import { users } from '../data/mockData'

const roles = ['Администратор', 'Эколог', 'Методолог', 'Лаборатория', 'Клиент']

export default function LoginPage() {
  const [email, setEmail] = useState('aliya.kasym@ecocalc.kz')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Эколог')
  const { login } = useAppContext()
  const navigate = useNavigate()

  const currentUser = users.find((user) => user.email === email)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const user = currentUser ?? {
      id: 'user-demo',
      name: 'Демо Пользователь',
      email,
      role: role as any,
      status: 'active',
      lastLogin: new Date().toLocaleString(),
    }
    login(user)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#F6F8FA] text-[#0B1F33]">
      <div className="grid min-h-screen lg:grid-cols-[1.15fr_0.85fr]">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F33] via-[#0D3D45] to-[#0F766E] px-6 py-10 text-white lg:px-14">
          <div className="relative z-10 flex min-h-full flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/12 text-lg font-bold ring-1 ring-white/15">E</div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em]">EcoCalc KZ</p>
                <p className="text-xs text-slate-300">Экологическая платформа РК</p>
              </div>
            </div>

            <div className="my-16 max-w-3xl">
              <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-100">
                Республика Казахстан · MVP demo
              </div>
              <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-normal md:text-5xl">
                Цифровая платформа экологического проектирования Республики Казахстан
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200">
                Единый frontend-прототип для НДВ, СЗЗ, РООС, ОВОС, ПУО, ПЭК, документов, проверки проектов и будущей интеграции с NCALayer/eLicense.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  ['MVP 72%', 'Готовность системы'],
                  ['NCALayer', '2 этап'],
                  ['eLicense', 'Подготовка'],
                ].map(([value, label]) => (
                  <div key={value} className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                    <p className="text-lg font-semibold">{value}</p>
                    <p className="mt-1 text-xs text-slate-300">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3 text-sm text-slate-200 md:grid-cols-3">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-200" /> Проверка проектов</div>
              <div className="flex items-center gap-2"><Database className="h-4 w-4 text-emerald-200" /> Нормативная база</div>
              <div className="flex items-center gap-2"><Leaf className="h-4 w-4 text-emerald-200" /> Экологические расчеты</div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-10 lg:px-12">
          <div className="w-full max-w-md">
            <div className="app-card p-7">
              <div className="mb-7">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Авторизация</p>
                <h2 className="mt-3 text-3xl font-semibold text-[#0B1F33]">Вход в EcoCalc KZ</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">Выберите роль и войдите в демо-режим. Реальная авторизация будет подключена на backend-этапе.</p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Email
                  <FormInput type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ivanov@company.kz" />
                </label>
                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Пароль
                  <FormInput type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" />
                </label>
                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Роль пользователя
                  <FormSelect value={role} onChange={(event) => setRole(event.target.value)}>
                    {roles.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </FormSelect>
                </label>
                <button className="btn-primary w-full" type="submit">
                  <CheckCircle className="h-4 w-4" /> Войти
                </button>
              </form>
            </div>

            <div className="mt-5 rounded-[20px] border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-panel">
              Демо-путь: эколог входит в систему, открывает компанию и объект, запускает НДВ, проверяет ошибки и формирует документы.
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
