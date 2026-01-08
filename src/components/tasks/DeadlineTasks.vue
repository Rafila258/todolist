<template>
  <TaskList
    :tasks="tasks.filter((t) => t.date && t.date < today && !t.completed)"
    @toggle-completed="$emit('toggle-completed', $event)"
    @toggle-priority="$emit('toggle-priority', $event)"
    @edit="$emit('edit', $event)"
    @delete="$emit('delete', $event)"
  />
</template>

<script setup>
import TaskList from './TaskList.vue'
import { ref } from 'vue'
const props = defineProps({ tasks: Array })
const today = new Date().toISOString().slice(0, 10)
</script>
