<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import TaskBoard from './components/TaskBoard.vue'

// ── types (inlined to avoid workspace dep in Vue MF) ──────────────────────────
type TaskStatus = 'todo' | 'in-progress' | 'done'
interface Task {
  id: string; title: string; description: string; status: TaskStatus
  assigneeId: string | null; projectId: string; priority: 'low' | 'medium' | 'high'
  createdAt: string; updatedAt: string
}

// ── mock data ─────────────────────────────────────────────────────────────────
const initialTasks: Task[] = [
  { id: 't1', title: 'Setup monorepo structure', description: 'Configure pnpm workspaces and shared packages', status: 'done', assigneeId: 'u1', projectId: 'p1', priority: 'high', createdAt: '2026-02-01T10:00:00Z', updatedAt: '2026-02-03T14:00:00Z' },
  { id: 't2', title: 'Implement Module Federation', description: 'Configure @module-federation/vite for all apps', status: 'done', assigneeId: 'u1', projectId: 'p1', priority: 'high', createdAt: '2026-02-03T09:00:00Z', updatedAt: '2026-02-05T16:00:00Z' },
  { id: 't3', title: 'Design shared component library', description: 'Create reusable UI components with Tailwind', status: 'in-progress', assigneeId: 'u3', projectId: 'p1', priority: 'medium', createdAt: '2026-02-05T11:00:00Z', updatedAt: '2026-02-10T09:00:00Z' },
  { id: 't4', title: 'Implement EventBus communication', description: 'Cross-MF communication via CustomEvents', status: 'in-progress', assigneeId: 'u2', projectId: 'p1', priority: 'high', createdAt: '2026-02-06T08:00:00Z', updatedAt: '2026-02-11T10:00:00Z' },
  { id: 't5', title: 'Setup CI/CD pipelines', description: 'Independent build and deploy for each MF', status: 'in-progress', assigneeId: 'u4', projectId: 'p1', priority: 'medium', createdAt: '2026-02-08T14:00:00Z', updatedAt: '2026-02-12T11:00:00Z' },
  { id: 't6', title: 'Write integration tests', description: 'E2E tests for MF interactions', status: 'todo', assigneeId: 'u2', projectId: 'p1', priority: 'medium', createdAt: '2026-02-10T09:00:00Z', updatedAt: '2026-02-10T09:00:00Z' },
  { id: 't7', title: 'Performance optimization', description: 'Analyze and optimize bundle sizes', status: 'todo', assigneeId: null, projectId: 'p1', priority: 'low', createdAt: '2026-02-11T15:00:00Z', updatedAt: '2026-02-11T15:00:00Z' },
  { id: 't8', title: 'Documentation', description: 'Architecture decisions and onboarding guide', status: 'todo', assigneeId: 'u3', projectId: 'p1', priority: 'low', createdAt: '2026-02-12T10:00:00Z', updatedAt: '2026-02-12T10:00:00Z' },
]

// ── state ─────────────────────────────────────────────────────────────────────
const tasks = ref<Task[]>(initialTasks)
const filterUserId = ref<string | null>(null)

const displayedTasks = computed(() =>
  filterUserId.value ? tasks.value.filter((t) => t.assigneeId === filterUserId.value) : tasks.value,
)

const counts = computed(() => ({
  todo: displayedTasks.value.filter((t) => t.status === 'todo').length,
  'in-progress': displayedTasks.value.filter((t) => t.status === 'in-progress').length,
  done: displayedTasks.value.filter((t) => t.status === 'done').length,
}))

// ── event bus integration ─────────────────────────────────────────────────────
function onMemberSelected(e: Event) {
  const detail = (e as CustomEvent<{ userId: string }>).detail
  filterUserId.value = filterUserId.value === detail.userId ? null : detail.userId
}

onMounted(() => { window.addEventListener('member:selected', onMemberSelected) })
onUnmounted(() => { window.removeEventListener('member:selected', onMemberSelected) })

// ── handlers ──────────────────────────────────────────────────────────────────
function handleStatusChange(taskId: string, newStatus: TaskStatus) {
  tasks.value = tasks.value.map((t) => {
    if (t.id !== taskId) return t
    window.dispatchEvent(new CustomEvent('task:statusChanged', {
      detail: { taskId: t.id, taskTitle: t.title, previousStatus: t.status, newStatus, assigneeId: t.assigneeId },
      bubbles: true,
    }))
    return { ...t, status: newStatus, updatedAt: new Date().toISOString() }
  })
}

function clearFilter() { filterUserId.value = null }
</script>

<template>
  <div class="space-y-6 pb-16">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">Vue 3</span>
          <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">Microfrontend</span>
        </div>
        <h1 class="text-2xl font-black text-slate-900 tracking-tighter">Task Dashboard</h1>
        <p class="text-sm text-slate-500 mt-1">{{ displayedTasks.length }} tasks · click to move between columns</p>
      </div>

      <button
        v-if="filterUserId"
        @click="clearFilter"
        class="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-rose-600 bg-rose-50 border border-rose-200 hover:bg-rose-100 px-4 py-2 rounded-full transition-all"
      >
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" />
        </svg>
        Clear filter
      </button>
    </div>

    <!-- Status summary -->
    <div class="flex flex-wrap gap-3">
      <div
        v-for="s in [
          { label: 'To do',       count: counts['todo'],        cls: 'text-slate-600 bg-slate-100 border-slate-200' },
          { label: 'In progress', count: counts['in-progress'], cls: 'text-amber-700 bg-amber-50 border-amber-200' },
          { label: 'Done',        count: counts['done'],        cls: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
        ]"
        :key="s.label"
        :class="['flex items-center gap-2 px-4 py-1.5 rounded-full border shadow-sm', s.cls]"
      >
        <span class="text-[10px] font-black uppercase tracking-widest opacity-60">{{ s.label }}</span>
        <span class="text-sm font-black">{{ s.count }}</span>
      </div>
    </div>

    <!-- Board -->
    <TaskBoard :tasks="displayedTasks" @status-change="handleStatusChange" />
  </div>
</template>
