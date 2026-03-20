import { useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@workos-inc/authkit-react'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import { ErrorBoundary } from './ErrorBoundary'

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center h-full min-h-80 p-8">
      <div className="space-y-4 w-full max-w-3xl animate-pulse">
        <div className="h-8 bg-slate-200/60 rounded-xl w-64" />
        <div className="h-4 bg-slate-200/50 rounded-lg w-96" />
        <div className="grid grid-cols-4 gap-6 mt-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-white rounded-2xl shadow-sm border border-slate-100" />
          ))}
        </div>
        <div className="h-64 bg-white rounded-2xl mt-6 shadow-sm border border-slate-100" />
      </div>
    </div>
  )
}

export function ProtectedLayout() {
  const { isLoading, user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (isLoading) {
    return (
      <div className="flex flex-col h-screen bg-slate-50">
        <LoadingFallback />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 relative">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-indigo-50/40 to-transparent pointer-events-none" />

      <Navbar onMenuToggle={() => setSidebarOpen((o) => !o)} />
      <div className="flex flex-1 overflow-hidden relative z-0">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-[1400px] mx-auto min-h-full">
            <ErrorBoundary>
              <Outlet />
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  )
}
