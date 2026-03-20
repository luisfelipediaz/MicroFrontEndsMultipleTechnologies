import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MicroFrontendWrapper } from './components/MicroFrontendWrapper'
import { ProtectedLayout } from './components/ProtectedLayout'
import LoginPage from './pages/LoginPage'

// React MF — exposes a React component directly
const MfHome = lazy(() => import('mfHome/App'))

// Vue MF — exposes mount/unmount functions
const MfTasks = lazy(async () => {
  const { mount, unmount } = await import('mfTasks/App')
  return {
    default: () => <MicroFrontendWrapper mount={mount} unmount={unmount} />,
  }
})

// Angular MF — exposes mount/unmount functions (webpack remote)
const MfTeam = lazy(async () => {
  const { mount, unmount } = await import('mfTeam/App')
  return {
    default: () => <MicroFrontendWrapper mount={mount} unmount={unmount} />,
  }
})

function CallbackPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/callback" element={<CallbackPage />} />

        {/* Protected routes — ProtectedLayout renders Navbar + Sidebar + Outlet */}
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route
            path="/home"
            element={
              <Suspense fallback={null}>
                <MfHome />
              </Suspense>
            }
          />
          <Route
            path="/tasks"
            element={
              <Suspense fallback={null}>
                <MfTasks />
              </Suspense>
            }
          />
          <Route
            path="/team"
            element={
              <Suspense fallback={null}>
                <MfTeam />
              </Suspense>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
