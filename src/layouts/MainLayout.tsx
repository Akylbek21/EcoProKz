import { useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAppContext } from '../app/AppContext'
import { Sidebar } from '../components/Sidebar'
import { Header } from '../components/Header'
import { Toast } from '../components/Toast'

export default function MainLayout() {
  const { user, toast } = useAppContext()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="lg:flex lg:min-h-screen">
        <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
        <div className="flex-1">
          <Header onMenuClick={() => setMobileMenuOpen(true)} />
          <main className="mx-auto max-w-[1480px] px-4 pb-12 pt-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
      <Toast message={toast} />
    </div>
  )
}
