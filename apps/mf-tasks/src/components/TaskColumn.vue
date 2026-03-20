<script setup lang="ts">
import TaskCard from './TaskCard.vue'

type TaskStatus = 'todo' | 'in-progress' | 'done'
interface Task {
  id: string; title: string; description: string; status: TaskStatus
  assigneeId: string | null; priority: 'low' | 'medium' | 'high'
  createdAt: string; updatedAt: string; projectId: string
}

defineProps<{
  title: string
  status: TaskStatus
  dotColor: string
  tasks: Task[]
}>()

const emit = defineEmits<{ (e: 'status-change', taskId: string, newStatus: TaskStatus): void }>()
</script>

<template>
  <div class="flex flex-col min-h-[480px]" style="background:rgba(248,250,252,0.6);border:1px solid rgba(226,232,240,0.5);border-radius:16px;padding:4px">
    <!-- Column header -->
    <div style="padding:12px;border-bottom:1px solid rgba(226,232,240,0.5);margin-bottom:4px;display:flex;align-items:center;justify-content:space-between">
      <div style="display:flex;align-items:center;gap:8px">
        <span :style="{ width:'8px', height:'8px', borderRadius:'50%', background:dotColor, display:'inline-block', flexShrink:0 }" />
        <span style="font-size:11px;font-weight:900;color:#475569;text-transform:uppercase;letter-spacing:0.1em">{{ title }}</span>
      </div>
      <span style="background:white;border:1px solid #e2e8f0;border-radius:999px;font-size:11px;font-weight:900;color:#64748b;padding:2px 8px">
        {{ tasks.length }}
      </span>
    </div>

    <!-- Cards -->
    <div style="flex:1;padding:4px;display:flex;flex-direction:column;gap:10px;overflow-y:auto">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @status-change="(taskId, newStatus) => emit('status-change', taskId, newStatus)"
      />

      <div
        v-if="tasks.length === 0"
        style="flex:1;display:flex;align-items:center;justify-content:center;padding:32px;border:2px dashed #cbd5e1;border-radius:20px;opacity:0.5"
      >
        <span style="font-size:11px;font-weight:900;color:#94a3b8;text-transform:uppercase;letter-spacing:0.1em">No tasks</span>
      </div>
    </div>
  </div>
</template>
