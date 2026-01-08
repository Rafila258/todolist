<template>
  <div class="profile-menu">
    <!-- Avatar -->
    <div class="avatar">
      {{ initial }}
    </div>
    
    <!-- TodoList text -->
    <span class="app-name">TodoList</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Computed property untuk mendapatkan inisial username
const initial = computed(() => {
  const name = localStorage.getItem('username') || ''
  return name ? name.trim().charAt(0).toUpperCase() : 'U'
})
</script>

<style scoped>
.profile-menu {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1.125rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.app-name {
  font-weight: 700;
  font-size: 1.25rem;
  color: #1f2937;
  letter-spacing: -0.025em;
}
</style>