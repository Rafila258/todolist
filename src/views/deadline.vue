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
    
    <!-- No deadline tasks message -->
    <div v-else class="empty-state">
      <div class="empty-state-icon">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <h3 class="empty-state-title">Don't have deadline task on this day</h3>
      <p class="empty-state-description">All your tasks are on track! Keep up the good work.</p>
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
  let list = tasks.value.filter((t) => t.date && t.date < today && !t.completed)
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