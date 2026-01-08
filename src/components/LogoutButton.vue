<template>
  <button class="nav-btn logout" @click="$emit('logout')" aria-label="Logout">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 17l5-5-5-5"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11 19H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span>Logout</span>
  </button>
</template>

<script setup>
// presentational
</script>

<style scoped>
.nav-btn.logout {
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
  border: none;
  background: transparent;
  color: var(--muted);
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}
.nav-btn.logout svg {
  opacity: 0.95;
}
.nav-btn.logout:hover {
  background: rgba(239, 68, 68, 0.06);
  color: var(--danger);
}
</style>
