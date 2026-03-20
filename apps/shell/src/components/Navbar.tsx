import { useAuth } from '@workos-inc/authkit-react'

interface Props {
  onMenuToggle: () => void
}

export function Navbar({ onMenuToggle }: Props) {
  const { user, signOut } = useAuth()

  const initial = user?.firstName?.[0] ?? user?.email?.[0]?.toUpperCase() ?? '?'
  const displayName = user?.firstName ?? user?.email ?? 'User'

  return (
    <header className="h-16 bg-white/80 backdrop-blur-xl flex items-center px-6 gap-4 shrink-0 z-50 border-b border-slate-200/60 sticky top-0">
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all"
        aria-label="Toggle navigation"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-[12px] flex items-center justify-center shadow-md">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="font-black text-slate-900 tracking-tighter text-lg leading-none">TaskFlow</span>
          <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest mt-0.5">Multi-Tech POC</span>
        </div>
      </div>

      <div className="flex-1" />

      {/* Tech badges */}
      <div className="hidden md:flex items-center gap-2">
        {[
          { label: 'React', color: 'bg-sky-100 text-sky-700' },
          { label: 'Vue', color: 'bg-emerald-100 text-emerald-700' },
          { label: 'Angular', color: 'bg-rose-100 text-rose-700' },
        ].map((t) => (
          <span key={t.label} className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${t.color}`}>
            {t.label}
          </span>
        ))}
      </div>

      <button
        onClick={() => signOut()}
        className="flex items-center gap-2 rounded-xl p-1.5 pr-3 bg-slate-50 border border-slate-200 hover:bg-white transition-all"
        title="Sign out"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <span className="text-white text-xs font-black">{initial}</span>
        </div>
        <span className="hidden sm:block text-sm font-bold text-slate-800">{displayName}</span>
      </button>
    </header>
  )
}
