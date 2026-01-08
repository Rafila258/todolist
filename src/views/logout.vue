<template><div /></template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
onMounted(() => {
  localStorage.removeItem('isLogin')
  router.push('/login')
})
</script>
