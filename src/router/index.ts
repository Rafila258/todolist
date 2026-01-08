import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  {
    path: '/dashboard',
    component: Dashboard,
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: 'home' },
      { path: 'home', component: () => import('@/views/DashboardHome.vue') },
      { path: 'all', component: () => import('@/views/all-tasks.vue') },
      { path: 'priority', component: () => import('@/views/priority.vue') },
      { path: 'deadline', component: () => import('@/views/deadline.vue') },
      { path: 'daily', component: () => import('@/views/daily.vue') },
      { path: 'completed', component: () => import('@/views/completed.vue') },
      { path: 'profile', component: () => import('@/views/profile.vue') },
      { path: 'theme', component: () => import('@/views/theme.vue') },
      { path: 'logout', component: () => import('@/views/logout.vue') },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('isLogin')
  if (to.meta.requiresAuth && !isLogin) {
    next('/login')
  } else {
    next()
  }
})

export default router
