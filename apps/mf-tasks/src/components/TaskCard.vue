<script setup lang="ts">
import { computed } from 'vue'

type TaskStatus = 'todo' | 'in-progress' | 'done'
interface Task {
  id: string; title: string; description: string; status: TaskStatus
  assigneeId: string | null; priority: 'low' | 'medium' | 'high'
  createdAt: string; updatedAt: string; projectId: string
}

const props = defineProps<{ task: Task }>()
const emit = defineEmits<{ (e: 'status-change', taskId: string, newStatus: TaskStatus): void }>()

const priorityColor = computed(() => ({
  high: '#ef4444', medium: '#f59e0b', low: '#10b981',
}[props.task.priority]))

const priorityLabel = computed(() => ({
  high: 'High', medium: 'Med', low: 'Low',
}[props.task.priority]))

const priorityBg = computed(() => ({
  high: 'rgba(239,68,68,0.1)', medium: 'rgba(245,158,11,0.1)', low: 'rgba(16,185,129,0.1)',
}[props.task.priority]))

const assignees: Record<string, { name: string; src: string }> = {
  u1: { name: 'Alice', src: 'https://api.dicebear.com/9.x/avataaars/svg?seed=alice' },
  u2: { name: 'Bob', src: 'https://api.dicebear.com/9.x/avataaars/svg?seed=bob' },
  u3: { name: 'Carol', src: 'https://api.dicebear.com/9.x/avataaars/svg?seed=carol' },
  u4: { name: 'David', src: 'https://api.dicebear.com/9.x/avataaars/svg?seed=david' },
}

const assignee = computed(() => props.task.assigneeId ? assignees[props.task.assigneeId] : null)

const nextStatuses = computed((): TaskStatus[] => {
  const map: Record<TaskStatus, TaskStatus[]> = {
    'todo': ['in-progress'],
    'in-progress': ['todo', 'done'],
    'done': ['in-progress'],
  }
  return map[props.task.status]
})

const nextStatusLabel = computed(() => {
  const labels: Record<TaskStatus, string> = { 'todo': 'Start', 'in-progress': 'Done', 'done': 'Reopen' }
  return labels[nextStatuses.value[0]]
})

function moveToNext() {
  emit('status-change', props.task.id, nextStatuses.value[0])
}
</script>

<template>
  <div
    style="background:white;border:1px solid rgba(226,232,240,0.8);border-radius:16px;padding:16px;cursor:pointer;transition:all 0.2s;box-shadow:0 1px 3px rgba(0,0,0,0.04)"
    @mouseenter="(e) => (e.currentTarget as HTMLElement).style.transform='translateY(-2px)'"
    @mouseleave="(e) => (e.currentTarget as HTMLElement).style.transform='translateY(0)'"
  >
    <!-- Priority indicator -->
    <div :style="{ width:'3px', height:'100%', background:priorityColor, borderRadius:'0 4px 4px 0', position:'absolute', left:0, top:0 }" />

    <!-- Header row -->
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px">
      <h3 style="font-size:13px;font-weight:700;color:#0f172a;line-height:1.3;flex:1">{{ task.title }}</h3>
      <span
        :style="{ fontSize:'9px', fontWeight:900, textTransform:'uppercase', letterSpacing:'0.05em', padding:'3px 7px', borderRadius:'999px', background:priorityBg, color:priorityColor, flexShrink:0 }"
      >{{ priorityLabel }}</span>
    </div>

    <!-- Description -->
    <p
      v-if="task.description"
      style="font-size:11px;color:#94a3b8;line-height:1.4;margin-bottom:12px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden"
    >{{ task.description }}</p>

    <!-- Footer -->
    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid rgba(226,232,240,0.5)">
      <!-- Assignee -->
      <div v-if="assignee" style="display:flex;align-items:center;gap:6px">
        <img
          :src="assignee.src"
          :alt="assignee.name"
          style="width:22px;height:22px;border-radius:8px;border:1.5px solid white;box-shadow:0 1px 3px rgba(0,0,0,0.1)"
        />
        <span style="font-size:10px;font-weight:700;color:#475569">{{ assignee.name }}</span>
      </div>
      <div v-else style="font-size:10px;color:#94a3b8;font-style:italic">Unassigned</div>

      <!-- Move button -->
      <button
        @click.stop="moveToNext"
        style="font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;padding:3px 8px;border-radius:999px;border:1px solid #e2e8f0;background:#f8fafc;color:#4f46e5;cursor:pointer;transition:all 0.15s"
        @mouseenter="(e) => { (e.currentTarget as HTMLElement).style.background='#4f46e5'; (e.currentTarget as HTMLElement).style.color='white' }"
        @mouseleave="(e) => { (e.currentTarget as HTMLElement).style.background='#f8fafc'; (e.currentTarget as HTMLElement).style.color='#4f46e5' }"
      >
        {{ nextStatusLabel }} →
      </button>
    </div>
  </div>
</template>

<style scoped>
div {
  position: relative;
}
</style>
