<template>
  <section style="padding: 1rem">
    <h2>Profile</h2>
    <div class="profile-box">
      <div><strong>Username:</strong> {{ username }}</div>
      <div style="margin-top: 0.5rem"><button @click="logout">Logout</button></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const username = ref('')
onMounted(() => {
  username.value = localStorage.getItem('username') || ''
})
const logout = () => {
  localStorage.removeItem('isLogin')
  router.push('/login')
}
</script>
