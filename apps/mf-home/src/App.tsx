import './index.css'
import { StatsGrid } from './components/StatsGrid'
import { RecentActivity } from './components/RecentActivity'
import { mockProject } from '@taskflow/shared'

export default function App() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  })

  return (
    <div className="space-y-4">
      <nav className="flex items-center gap-1.5 text-xs text-slate-500 select-none">
        <span className="hover:text-violet-600 cursor-pointer transition-colors">Projects</span>
        <span className="text-slate-300">›</span>
        <span className="hover:text-violet-600 cursor-pointer transition-colors">{mockProject.name}</span>
        <span className="text-slate-300">›</span>
        <span className="text-slate-700 font-medium">Board</span>
      </nav>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div style={{ width: 36, height: 36, borderRadius: 8, background: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-slate-900 leading-tight">{mockProject.name}</h1>
            <p className="text-xs text-slate-500 mt-0.5">{mockProject.description}</p>
          </div>
        </div>
        <p className="text-xs text-slate-400 hidden sm:block">{today} · Good morning, Alice 👋</p>
      </div>

      <StatsGrid />
      <RecentActivity />
    </div>
  )
}
