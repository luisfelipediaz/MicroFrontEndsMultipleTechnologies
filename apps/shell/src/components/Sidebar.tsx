import { NavLink } from 'react-router-dom'
import { useAuth } from '@workos-inc/authkit-react'
import { OrganizationSwitcher } from '@workos-inc/widgets'

interface Props {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  {
    to: '/home',
    label: 'Dashboard',
    tech: 'React',
    techColor: 'bg-sky-100 text-sky-700',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10-3a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z" />
      </svg>
    ),
  },
  {
    to: '/tasks',
    label: 'Tasks',
    tech: 'Vue 3',
    techColor: 'bg-emerald-100 text-emerald-700',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    to: '/team',
    label: 'Team',
    tech: 'Angular',
    techColor: 'bg-rose-100 text-rose-700',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
]

export function Sidebar({ isOpen, onClose }: Props) {
  const { user, signOut, getAccessToken, switchToOrganization } = useAuth()

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.email || 'User'
  const initials = [user?.firstName?.[0], user?.lastName?.[0]].filter(Boolean).join('').toUpperCase() || user?.email?.[0]?.toUpperCase() || '?'
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          flex flex-col shrink-0 w-[260px] bg-white/80 backdrop-blur-2xl border-r border-slate-200/60 z-40 relative
          transition-transform duration-300
          ${isOpen ? 'fixed inset-y-0 left-0 translate-x-0' : 'h-full -translate-x-full md:translate-x-0'}
        `}
      >
        <div className="px-6 pt-8 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-500 text-white rounded-[14px] flex items-center justify-center shrink-0 shadow-md">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-black text-slate-900 tracking-tighter">TaskFlow</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Multi-Tech POC</p>
            </div>
          </div>
        </div>

        <div className="px-3 py-4 flex-1">
          <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 px-3 mb-3">Microfrontends</p>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-[16px] text-sm font-bold transition-all ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50 ring-1 ring-indigo-500/10'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? 'text-indigo-600' : 'text-slate-400'}>
                      {item.icon}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    <span className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full ${item.techColor}`}>
                      {item.tech}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 mt-auto">
          <div className="bg-slate-900 rounded-[20px] p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center shrink-0">
                <span className="text-white text-xs font-black">{initials}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{fullName}</p>
                <p className="text-[9px] font-black text-indigo-300/70 uppercase tracking-widest truncate">{user?.email ?? ''}</p>
              </div>
              <button
                onClick={() => signOut()}
                title="Sign out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
            {user && (
              <OrganizationSwitcher authToken={getAccessToken} switchToOrganization={switchToOrganization} />
            )}
          </div>
        </div>
      </aside>
    </>
  )
}
