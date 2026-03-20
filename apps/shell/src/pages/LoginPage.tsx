import { useAuth } from '@workos-inc/authkit-react'
import { Navigate } from 'react-router-dom'

export default function LoginPage() {
  const { user, isLoading, signIn } = useAuth()

  if (!isLoading && user) {
    return <Navigate to="/home" replace />
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/60 via-transparent to-violet-50/40 pointer-events-none" />

      <div className="relative w-full max-w-sm">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/60 p-8 space-y-6">
          {/* Logo */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-[18px] flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-center">
              <h1 className="font-black text-slate-900 tracking-tighter text-2xl leading-none">TaskFlow</h1>
              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mt-1">Multi-Tech POC</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-100" />

          {/* Heading */}
          <div className="space-y-1 text-center">
            <h2 className="text-lg font-bold text-slate-900">Welcome back</h2>
            <p className="text-sm text-slate-500">Sign in to your account to continue</p>
          </div>

          {/* Sign in button */}
          <button
            onClick={() => signIn({ organizationId: import.meta.env.VITE_WORKOS_DEFAULT_ORG_ID || undefined })}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
            )}
            Sign in
          </button>

          {/* Tech badges */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {[
              { label: 'React', color: 'bg-sky-100 text-sky-700' },
              { label: 'Vue', color: 'bg-emerald-100 text-emerald-700' },
              { label: 'Angular', color: 'bg-rose-100 text-rose-700' },
            ].map((t) => (
              <span key={t.label} className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${t.color}`}>
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
