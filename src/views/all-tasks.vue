<template>
  <section class="view-section">
    <TaskList
      :tasks="filteredTasks"
      @toggle-completed="toggleCompleted"
      @toggle-priority="togglePriority"
      @edit="openEdit"
      @delete="deleteTask"
    />
  </section>
</template>

<script setup>
import { inject, computed } from 'vue'
import TaskList from '@/components/tasks/TaskList.vue'
import { useTasks, compareTasks } from '@/composables/useTasks'

const searchQuery = inject('searchQuery', '')
const { tasks, toggleCompleted, togglePriority, deleteTask, updateTask } = useTasks()

const q = computed(() =>
  searchQuery && typeof searchQuery.value === 'string'
    ? searchQuery.value.trim().toLowerCase()
    : '',
)

const filteredTasks = computed(() => {
  if (!q.value) return tasks.value
  return tasks.value.filter(
    (t) =>
      (t.title || '').toLowerCase().includes(q.value) ||
      (t.description || '').toLowerCase().includes(q.value),
  )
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
</style>
