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
    
    <!-- No priority tasks message -->
    <div v-else class="empty-state">
      <div class="empty-state-icon">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
        </svg>
      </div>
      <h3 class="empty-state-title">Don't have priority task on this day</h3>
      <p class="empty-state-description">All your tasks are well-organized! Priority tasks will appear here when marked.</p>
    </div>
  </section>
</template>

<script setup>
import { inject, computed } from 'vue'
import TaskList from '@/components/tasks/TaskList.vue'
import { useTasks, compareTasks } from '@/composables/useTasks'

const searchQuery = inject('searchQuery', '')
const { tasks, toggleCompleted, togglePriority, deleteTask } = useTasks()

const q = computed(() =>
  searchQuery && typeof searchQuery.value === 'string'
    ? searchQuery.value.trim().toLowerCase()
    : '',
)

const filteredTasks = computed(() => {
  let list = tasks.value.filter((t) => t.priority && !t.completed)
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
  background-color: #fde68a;
  border-radius: 50%;
  margin-bottom: 1.5rem;
  color: #92400e;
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