<template>
  <div class="min-h-screen flex items-center justify-center p-5 lg:p-12 bg-gradient-to-br from-indigo-50 to-white">
    <div class="w-full max-w-md lg:max-w-lg bg-white rounded-2xl p-8 lg:p-12 shadow-2xl border border-indigo-100" role="main" aria-labelledby="loginTitle">
      <div class="flex gap-4 items-center mb-8">
        <svg
          class="w-12 h-12 flex-shrink-0"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#4F46E5" />
          <path
            d="M7 12h10M7 16h10M7 8h6"
            stroke="#fff"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <div>
          <h1 id="loginTitle" class="m-0 text-2xl lg:text-3xl font-bold text-gray-900">ToDoList</h1>
          <p class="mt-1 mb-0 text-gray-500 text-base lg:text-lg">Sign in to your account</p>
        </div>
      </div>

      <form @submit.prevent="onSubmit" novalidate>
        <div class="mb-6">
          <label for="username" class="sr-only">Username</label>
          <div class="flex items-center gap-3 bg-gray-50 rounded-xl p-4 lg:p-5 border-2 border-transparent transition-all duration-200 hover:border-indigo-300 focus-within:border-indigo-400" :class="{ 'border-red-300 bg-red-50': usernameError }">
            <svg
              class="w-5 h-5 text-gray-400 flex-shrink-0"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M21 21a8 8 0 0 0-14 0"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <input
              id="username"
              v-model.trim="username"
              @blur="touched.username = true"
              placeholder="Username"
              autocomplete="username"
              class="border-none outline-none w-full text-base lg:text-lg bg-transparent font-medium placeholder-gray-400"
            />
          </div>
          <p v-if="usernameError" class="mt-2 ml-2 text-red-500 text-sm font-medium">{{ usernameError }}</p>
        </div>

        <div class="mb-6">
          <label for="password" class="sr-only">Password</label>
          <div class="flex items-center gap-3 bg-gray-50 rounded-xl p-4 lg:p-5 border-2 border-transparent transition-all duration-200 hover:border-indigo-300 focus-within:border-indigo-400" :class="{ 'border-red-300 bg-red-50': passwordError }">
            <svg
              class="w-5 h-5 text-gray-400 flex-shrink-0"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="11"
                width="18"
                height="10"
                rx="2"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M7 11V8a5 5 0 0 1 10 0v3"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <input
              id="password"
              v-model="password"
              @blur="touched.password = true"
              type="password"
              placeholder="Password"
              autocomplete="current-password"
              class="border-none outline-none w-full text-base lg:text-lg bg-transparent font-medium placeholder-gray-400"
            />
          </div>
          <p v-if="passwordError" class="mt-2 ml-2 text-red-500 text-sm font-medium">{{ passwordError }}</p>
        </div>

        <div class="flex items-center justify-between mb-7">
          <label class="flex items-center text-gray-600 text-base cursor-pointer">
            <input type="checkbox" v-model="remember" class="mr-2 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" /> 
            <span>Remember me</span>
          </label>
          <a class="text-indigo-600 no-underline font-medium text-base hover:text-indigo-700 hover:underline transition-colors" href="#" @click.prevent>Forgot?</a>
        </div>

        <!-- Quick helper button to go straight to dashboard -->
        <button type="button" class="w-full py-3 lg:py-4 px-6 rounded-xl bg-gray-100 text-gray-700 border border-gray-200 font-semibold cursor-pointer text-base lg:text-lg transition-all duration-200 mb-4 hover:bg-gray-200 hover:-translate-y-px active:translate-y-0" @click="quickLogin" aria-label="Quick login to dashboard">
          Quick Access
        </button>

        <button type="submit" class="w-full py-3 lg:py-4 px-6 rounded-xl bg-blue-500 text-white border-none font-semibold cursor-pointer text-base lg:text-lg transition-all duration-200 mb-4 hover:bg-blue-600 hover:-translate-y-px active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:hover:translate-y-0 shadow-lg hover:shadow-xl" :disabled="!isValid || loading">
          <span v-if="loading" class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Signing in...
          </span>
          <span v-else>Sign In</span>
        </button>

        <p class="mt-4 text-red-500 text-center text-base font-medium" v-if="authError">{{ authError }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const username = ref('')
const password = ref('')
const remember = ref(false)
const loading = ref(false)
const authError = ref('')
const touched = ref({ username: false, password: false })

// akun dummy
const USER = { username: 'admin', password: '123' }

const usernameError = computed(() => {
  if (!touched.value.username) return ''
  if (!username.value) return 'Username is required.'
  if (username.value.length < 3) return 'Username must be at least 3 characters.'
  return ''
})

const passwordError = computed(() => {
  if (!touched.value.password) return ''
  if (!password.value) return 'Password is required.'
  if (password.value.length < 3) return 'Password must be at least 3 characters.'
  return ''
})

const isValid = computed(
  () => !usernameError.value && !passwordError.value && username.value && password.value,
)

const onSubmit = async () => {
  touched.value = { username: true, password: true }
  authError.value = ''
  if (!isValid.value) return
  loading.value = true
  await new Promise((res) => setTimeout(res, 600))
  if (username.value === USER.username && password.value === USER.password) {
    localStorage.setItem('isLogin', 'true')
    if (remember.value) localStorage.setItem('username', username.value)
    // go explicitly to dashboard home to ensure Dashboard shell renders
    router.push('/dashboard/home')
  } else {
    authError.value = 'Invalid username or password.'
    loading.value = false
  }
}

const quickLogin = () => {
  // quick demo navigation — mark as logged in and go to dashboard
  localStorage.setItem('isLogin', 'true')
  // quick access should also target dashboard home
  router.push('/dashboard/home')
}
</script>