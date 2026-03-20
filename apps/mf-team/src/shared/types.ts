export type TaskStatus = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  assigneeId: string | null
  projectId: string
  priority: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  name: string
  role: string
  avatarUrl: string
  email: string
  tasksAssigned: number
  tasksCompleted: number
}

export interface MemberSelectedEvent {
  userId: string
  userName: string
}

export interface TaskStatusChangedEvent {
  taskId: string
  taskTitle: string
  previousStatus: TaskStatus
  newStatus: TaskStatus
  assigneeId: string | null
}
