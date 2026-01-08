<template>
  <button class="theme-toggle" @click="$emit('toggle')" :aria-pressed="isDark">
    <span v-if="isDark">🌙</span>
    <span v-else>🌞</span>
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const isDark = ref(false)
onMounted(() => {
  isDark.value = localStorage.getItem('theme') === 'dark'
})
</script>

<style scoped>
.theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
}
</style>
