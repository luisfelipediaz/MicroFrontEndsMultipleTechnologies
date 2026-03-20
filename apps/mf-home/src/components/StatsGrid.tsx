import { mockProject, mockTasks, mockUsers } from '@taskflow/shared'

const avatarGradients = [
  'linear-gradient(135deg,#a78bfa,#6366f1)',
  'linear-gradient(135deg,#34d399,#14b8a6)',
  'linear-gradient(135deg,#fbbf24,#f97316)',
  'linear-gradient(135deg,#f472b6,#f43f5e)',
]

interface MetricCardProps {
  label: string
  value: number | string
  sub: string
  valueColor: string
}

function MetricCard({ label, value, sub, valueColor }: MetricCardProps) {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 flex flex-col gap-3 hover:shadow-lg transition-shadow">
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-3xl font-black tracking-tighter" style={{ color: valueColor }}>{value}</p>
      <p className="text-[10px] font-bold text-slate-400 border-t border-slate-100 pt-2">{sub}</p>
    </div>
  )
}

export function StatsGrid() {
  const completionRate = Math.round((mockProject.completedTasks / mockProject.totalTasks) * 100)
  const inProgress = mockTasks.filter((t) => t.status === 'in-progress').length
  const done = mockTasks.filter((t) => t.status === 'done').length
  const todo = mockTasks.filter((t) => t.status === 'todo').length

  const legend = [
    { label: 'Done',        val: done,       color: '#10b981' },
    { label: 'In Progress', val: inProgress,  color: '#4f46e5' },
    { label: 'To Do',       val: todo,        color: '#94a3b8' },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Sprint card */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50/50 flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Sprint</span>
            <span className="text-[9px] font-black text-white bg-indigo-600 px-2.5 py-1 rounded-full">SPRINT 01</span>
          </div>
          <span className="text-[10px] font-bold text-slate-400">Feb 12 – Feb 26</span>
        </div>

        <div className="p-6 space-y-4">
          {/* Progress bar */}
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all"
              style={{ width: `${completionRate}%` }}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              {legend.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm rotate-45 shrink-0" style={{ background: s.color }} />
                  <div>
                    <span className="text-lg font-black leading-none" style={{ color: s.color }}>{s.val}</span>
                    <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">{s.label}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
              <div className="flex -space-x-2">
                {mockUsers.map((u, i) => (
                  <img
                    key={u.id}
                    src={u.avatarUrl}
                    alt={u.name}
                    title={u.name}
                    className="w-8 h-8 rounded-xl ring-2 ring-white shadow-sm"
                    style={{ background: avatarGradients[i % avatarGradients.length] }}
                  />
                ))}
              </div>
              <div>
                <span className="text-base font-black text-indigo-600">{completionRate}% complete</span>
                <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Velocity</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Total Tasks"  value={mockProject.totalTasks} sub="Active scope"          valueColor="#0f172a" />
        <MetricCard label="Completed"    value={done}                   sub={`${completionRate}% achieved`} valueColor="#10b981" />
        <MetricCard label="In Progress"  value={inProgress}             sub="Developing"             valueColor="#4f46e5" />
        <MetricCard label="Backlog"      value={todo}                   sub="Remaining"               valueColor="#64748b" />
      </div>
    </div>
  )
}
