import type { Task, User } from './types'

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Alice Johnson',
    role: 'Frontend Lead',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=alice',
    email: 'alice@taskflow.dev',
    tasksAssigned: 8,
    tasksCompleted: 5,
  },
  {
    id: 'u2',
    name: 'Bob Martinez',
    role: 'Backend Engineer',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=bob',
    email: 'bob@taskflow.dev',
    tasksAssigned: 6,
    tasksCompleted: 4,
  },
  {
    id: 'u3',
    name: 'Carol White',
    role: 'UX Designer',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=carol',
    email: 'carol@taskflow.dev',
    tasksAssigned: 4,
    tasksCompleted: 3,
  },
  {
    id: 'u4',
    name: 'David Kim',
    role: 'DevOps Engineer',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=david',
    email: 'david@taskflow.dev',
    tasksAssigned: 5,
    tasksCompleted: 5,
  },
]

export const mockTasks: Task[] = [
  { id: 't1', title: 'Setup monorepo structure', description: '', status: 'done', assigneeId: 'u1', projectId: 'p1', priority: 'high', createdAt: '2026-02-01T10:00:00Z', updatedAt: '2026-02-03T14:00:00Z' },
  { id: 't2', title: 'Implement Module Federation', description: '', status: 'done', assigneeId: 'u1', projectId: 'p1', priority: 'high', createdAt: '2026-02-03T09:00:00Z', updatedAt: '2026-02-05T16:00:00Z' },
  { id: 't3', title: 'Design shared component library', description: '', status: 'in-progress', assigneeId: 'u3', projectId: 'p1', priority: 'medium', createdAt: '2026-02-05T11:00:00Z', updatedAt: '2026-02-10T09:00:00Z' },
  { id: 't4', title: 'Implement EventBus communication', description: '', status: 'in-progress', assigneeId: 'u2', projectId: 'p1', priority: 'high', createdAt: '2026-02-06T08:00:00Z', updatedAt: '2026-02-11T10:00:00Z' },
  { id: 't5', title: 'Setup CI/CD pipelines', description: '', status: 'in-progress', assigneeId: 'u4', projectId: 'p1', priority: 'medium', createdAt: '2026-02-08T14:00:00Z', updatedAt: '2026-02-12T11:00:00Z' },
  { id: 't6', title: 'Write integration tests', description: '', status: 'todo', assigneeId: 'u2', projectId: 'p1', priority: 'medium', createdAt: '2026-02-10T09:00:00Z', updatedAt: '2026-02-10T09:00:00Z' },
  { id: 't7', title: 'Performance optimization', description: '', status: 'todo', assigneeId: null, projectId: 'p1', priority: 'low', createdAt: '2026-02-11T15:00:00Z', updatedAt: '2026-02-11T15:00:00Z' },
  { id: 't8', title: 'Documentation', description: '', status: 'todo', assigneeId: 'u3', projectId: 'p1', priority: 'low', createdAt: '2026-02-12T10:00:00Z', updatedAt: '2026-02-12T10:00:00Z' },
]
