<template>
  <TaskList
    :tasks="tasks.filter((t) => t.completed)"
    @toggle-completed="$emit('toggle-completed', $event)"
    @toggle-priority="$emit('toggle-priority', $event)"
    @edit="$emit('edit', $event)"
    @delete="$emit('delete', $event)"
  />
</template>

<script setup>
import TaskList from './TaskList.vue'
const props = defineProps({ tasks: Array })
</script>
