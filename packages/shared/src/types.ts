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

export interface Project {
  id: string
  name: string
  description: string
  totalTasks: number
  completedTasks: number
  members: string[]
  color: string
}

export interface TaskStatusChangedEvent {
  taskId: string
  taskTitle: string
  previousStatus: TaskStatus
  newStatus: TaskStatus
  assigneeId: string | null
}

export interface TaskAssignedEvent {
  taskId: string
  taskTitle: string
  userId: string
  userName: string
}

export interface MemberSelectedEvent {
  userId: string
  userName: string
}
