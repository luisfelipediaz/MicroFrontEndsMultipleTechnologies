<script setup lang="ts">
import TaskColumn from './TaskColumn.vue'

type TaskStatus = 'todo' | 'in-progress' | 'done'
interface Task {
  id: string; title: string; description: string; status: TaskStatus
  assigneeId: string | null; priority: 'low' | 'medium' | 'high'
  createdAt: string; updatedAt: string; projectId: string
}

defineProps<{ tasks: Task[] }>()
const emit = defineEmits<{ (e: 'status-change', taskId: string, newStatus: TaskStatus): void }>()

const columns: { title: string; status: TaskStatus; dotColor: string }[] = [
  { title: 'To Do',       status: 'todo',        dotColor: '#94a3b8' },
  { title: 'In Progress', status: 'in-progress',  dotColor: '#fbbf24' },
  { title: 'Done',        status: 'done',         dotColor: '#10b981' },
]
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    <TaskColumn
      v-for="col in columns"
      :key="col.status"
      :title="col.title"
      :status="col.status"
      :dot-color="col.dotColor"
      :tasks="tasks.filter((t) => t.status === col.status)"
      @status-change="(taskId, newStatus) => emit('status-change', taskId, newStatus)"
    />
  </div>
</template>
