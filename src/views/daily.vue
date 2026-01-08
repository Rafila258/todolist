<template>
  <section class="view-section">
    <div v-if="filteredTasks.length > 0">
      <TaskList
        :tasks="filteredTasks"
        @toggle-completed="toggleCompleted"
        @toggle-priority="togglePriority"
        @edit="openEdit"
        @delete="deleteTask"
      />
    </div>
    
    <!-- No tasks message -->
    <div v-else class="empty-state">
      <div class="empty-state-icon">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      </div>
      <h3 class="empty-state-title">Don't have tasks on this day</h3>
      <p class="empty-state-description">You're all caught up! Add a new task to stay organized.</p>
    </div>
  </section>
</template>

<script setup>
import { inject, computed } from 'vue'
import TaskList from '@/components/tasks/TaskList.vue'
import { useTasks, compareTasks } from '@/composables/useTasks'

const searchQuery = inject('searchQuery', '')
const { tasks, toggleCompleted, togglePriority, deleteTask } = useTasks()

const today = new Date().toISOString().slice(0, 10)
const q = computed(() =>
  searchQuery && typeof searchQuery.value === 'string'
    ? searchQuery.value.trim().toLowerCase()
    : '',
)

const filteredTasks = computed(() => {
  let list = tasks.value.filter((t) => t.date === today)
  if (q.value) {
    list = list.filter(
      (t) =>
        (t.title || '').toLowerCase().includes(q.value) ||
        (t.description || '').toLowerCase().includes(q.value),
    )
  }
  return list.slice().sort(compareTasks)
})

const openEditInjected = inject('openEdit', null)
const openEdit = (task) => {
  if (openEditInjected) openEditInjected(task)
  else console.log('edit', task)
}
</script>

<style scoped>
.view-section {
  padding: 1rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  text-align: center;
  background-color: #f9fafb;
  border-radius: 1rem;
  border: 1px dashed #e5e7eb;
  margin-top: 2rem;
}

.empty-state-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  background-color: #ede9fe;
  border-radius: 50%;
  margin-bottom: 1.5rem;
  color: #6366f1;
}

.empty-state-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.empty-state-description {
  font-size: 1rem;
  color: #6b7280;
  max-width: 400px;
}
</style>