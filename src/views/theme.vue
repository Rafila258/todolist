<template>
  <section style="padding: 1rem">
    <h2>Theme</h2>
    <div style="margin-top: 0.5rem">
      <button @click="setTheme('light')">Light</button>
      <button @click="setTheme('dark')">Dark</button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const theme = ref(localStorage.getItem('theme') || 'light')
const setTheme = (t) => {
  theme.value = t
  localStorage.setItem('theme', t)
}
</script>
