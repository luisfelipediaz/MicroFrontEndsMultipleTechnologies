import { useEffect, useState } from 'react'
import { eventBus, mockTasks, mockUsers, type Task } from '@taskflow/shared'

interface ActivityItem {
  id: string
  message: string
  time: string
  type: 'status' | 'assign'
}

const initialActivity: ActivityItem[] = [
  { id: 'a1', message: 'Setup monorepo structure moved to Done', time: '2d ago', type: 'status' },
  { id: 'a2', message: 'Module Federation implementation moved to Done', time: '1d ago', type: 'status' },
  { id: 'a3', message: 'Alice started Design shared component library', time: '5h ago', type: 'assign' },
  { id: 'a4', message: 'Bob started Implement EventBus communication', time: '3h ago', type: 'assign' },
]

function getUser(id: string | null) {
  if (!id) return null
  return mockUsers.find((u) => u.id === id) ?? null
}

function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
}

const statusStyles: Record<Task['status'], { label: string; cls: string }> = {
  done:          { label: 'DONE',        cls: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' },
  'in-progress': { label: 'IN PROGRESS', cls: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20' },
  todo:          { label: 'TO DO',       cls: 'bg-slate-50 text-slate-600 ring-slate-600/20' },
}

const priorityColors: Record<Task['priority'], string> = {
  high: 'text-rose-500',
  medium: 'text-amber-500',
  low: 'text-emerald-500',
}

export function RecentActivity() {
  const [activity, setActivity] = useState<ActivityItem[]>(initialActivity)
  const [recentTasks] = useState<Task[]>(
    [...mockTasks]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 7),
  )

  useEffect(() => {
    const unsubStatus = eventBus.on('task:statusChanged', (detail) => {
      setActivity((prev) => [
        { id: `evt-${Date.now()}`, message: `"${detail.taskTitle}" → ${detail.newStatus}`, time: 'now', type: 'status' },
        ...prev.slice(0, 9),
      ])
    })
    const unsubAssign = eventBus.on('task:assigned', (detail) => {
      setActivity((prev) => [
        { id: `evt-${Date.now()}`, message: `"${detail.taskTitle}" assigned to ${detail.userName}`, time: 'now', type: 'assign' },
        ...prev.slice(0, 9),
      ])
    })
    return () => { unsubStatus(); unsubAssign() }
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start mt-6">
      {/* Issue list */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50/50 flex items-center justify-between px-6 py-4">
          <span className="text-sm font-black text-slate-900">Recent Issues</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{recentTasks.length} items</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Key</th>
                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Summary</th>
                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">P</th>
                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Assignee</th>
                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentTasks.map((task, i) => {
                const user = getUser(task.assigneeId)
                const s = statusStyles[task.status]
                return (
                  <tr key={task.id} className="hover:bg-indigo-50/30 transition-colors cursor-pointer">
                    <td className="px-6 py-4 text-sm font-black text-indigo-600">TF-{i + 1}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900 max-w-[240px] truncate">{task.title}</td>
                    <td className="px-6 py-4 text-center">
                      <svg className={`w-3.5 h-3.5 mx-auto ${priorityColors[task.priority]}`} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L1 21h22L12 2z" />
                      </svg>
                    </td>
                    <td className="px-6 py-4">
                      {user ? (
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-lg bg-indigo-500 flex items-center justify-center">
                            <span className="text-white text-[9px] font-black">{getInitials(user.name)}</span>
                          </div>
                          <span className="text-xs font-bold text-slate-600">{user.name.split(' ')[0]}</span>
                        </div>
                      ) : (
                        <span className="text-xs italic text-slate-400">Unassigned</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ring-1 ring-inset ${s.cls}`}>
                        {s.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity log */}
      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-800">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <span className="text-sm font-black text-white">Live Activity</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Live</span>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {activity.slice(0, 6).map((item, idx) => (
            <div key={item.id} className="relative flex gap-4">
              {idx < 5 && (
                <div className="absolute left-3.5 top-9 bottom-[-20px] w-[1px] bg-slate-800" />
              )}
              <div className={`w-7 h-7 rounded-xl shrink-0 flex items-center justify-center z-10 ${
                item.type === 'status' ? 'bg-indigo-500' : 'bg-violet-500'
              }`}>
                {item.type === 'status' ? (
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-slate-200 leading-tight">{item.message}</p>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
