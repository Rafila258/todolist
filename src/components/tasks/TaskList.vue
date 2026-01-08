<template>
  <div class="grid">
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle-completed="$emit('toggle-completed', $event)"
      @toggle-priority="$emit('toggle-priority', $event)"
      @edit="$emit('edit', $event)"
      @delete="$emit('delete', $event)"
    />
  </div>
</template>

<script setup>
import TaskItem from './TaskItem.vue'
const props = defineProps({ tasks: Array })
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}
</style>
