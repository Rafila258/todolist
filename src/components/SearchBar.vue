<template>
  <div class="search-bar">
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :placeholder="placeholder || 'Search tasks...'"
      aria-label="Search"
    />
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
const props = defineProps({ modelValue: String, placeholder: String })
</script>

<style scoped>
.search-bar input {
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  width: 220px;
}
</style>
