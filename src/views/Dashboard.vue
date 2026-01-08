<template>
  <div class="dashboard-page flex min-h-screen bg-gradient-to-b from-gray-50 to-white font-inter">
    <!-- Overlay untuk sidebar (mobile only) -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 bg-black/35 z-[998] lg:hidden"
      @click="toggleSidebar"
      aria-hidden="true"
    ></div>

    <!-- Sidebar -->
    <aside
      class="sidebar w-[220px] bg-white border-r border-gray-200 flex-shrink-0 fixed lg:relative top-0 left-0 h-screen z-[999] -translate-x-full lg:translate-x-0 transition-transform duration-300"
      :class="{ 'translate-x-0': sidebarOpen }"
    >
      <div class="sidebar-header flex items-center gap-3 p-4 border-b border-gray-100">
        <ProfileMenu :clickable="false" />
      </div>

      <nav class="sidebar-nav p-3">
        <ul class="list-none p-0 m-0">
          <li
            v-for="item in menuItems"
            :key="item.view"
            :class="{ active: currentView === item.view }"
            @click="selectView(item.view)"
            class="nav-item my-1"
          >
            <button
              class="nav-btn flex gap-3 items-center w-full border-none bg-transparent text-gray-800 p-3 rounded-lg cursor-pointer font-semibold text-sm hover:bg-gray-100"
              :aria-label="item.label"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  v-if="item.icon === 'home'"
                  d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V11.5z"
                  stroke="currentColor"
                  stroke-width="1.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  v-else-if="item.icon === 'add'"
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
                <rect
                  v-else-if="item.icon === 'all'"
                  x="3"
                  y="4"
                  width="18"
                  height="16"
                  rx="2"
                  stroke="currentColor"
                  stroke-width="1.2"
                />
                <path
                  v-else-if="item.icon === 'priority'"
                  d="M12 17.3l6.18 3.73-1.64-7.03L21 9.24l-7.19-.62L12 2 10.19 8.62 3 9.24l4.46 4.76L5.82 21z"
                  stroke="currentColor"
                  stroke-width="0.5"
                  fill="currentColor"
                />
                <circle
                  v-else-if="item.icon === 'deadline'"
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  stroke-width="1.2"
                />
                <path
                  v-if="item.icon === 'deadline'"
                  d="M12 7v6l4 2"
                  stroke="currentColor"
                  stroke-width="1.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  v-else-if="item.icon === 'daily'"
                  d="M12 3v2M19 6l-1.4 1.4M21 12h-2M5 6L6.4 7.4M3 12h2M17.6 17.6L19 19M12 21v-2M7 17.6L5.6 19"
                  stroke="currentColor"
                  stroke-width="1.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  v-else-if="item.icon === 'completed'"
                  d="M20 6L9 17l-5-5"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>{{ item.label }}</span>
            </button>
          </li>

          <li class="nav-item bottom mt-4">
            <LogoutButton @logout="logout" />
          </li>
        </ul>
      </nav>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Content Area -->
      <section class="content p-6 flex-1 overflow-auto">
        <div class="toolbar flex items-center justify-between mb-5">
          <div class="view-name text-2xl font-bold">{{ viewTitle }}</div>
          <div v-if="currentView !== 'home'" class="counts text-gray-500 text-sm">
            {{ filteredTasks.length }} tasks
          </div>
        </div>

        <!-- Search dan Tombol Add dipindahkan ke atas Overview -->
        <div class="search-add-container flex items-center justify-between mb-6">
          <div class="search flex-1 max-w-[800px]">
            <SearchBar v-model="searchQuery" />
          </div>
          <div class="flex items-center gap-3 ml-4">
            <button
              class="btn add-btn flex items-center gap-2 h-10 px-4 rounded-lg text-sm font-semibold border-none bg-blue-500 text-white cursor-pointer shadow-md hover:bg-blue-600 transition-colors"
              @click="openAdd"
              aria-label="Add task"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>Add</span>
            </button>
          </div>
        </div>

        <!-- Ini adalah tempat card "Overview" dan lain-lain muncul -->
        <router-view />
      </section>
    </div>

    <!-- Modal: Add / Edit -->
    <div class="modal fixed inset-0 flex items-center justify-center z-[1000] p-5" v-if="showModal">
      <div class="modal-backdrop absolute inset-0 bg-black/70 z-[1000]" @click="closeModal"></div>
      <form
        class="modal-card relative bg-white p-6 rounded-xl w-full max-w-[500px] z-[1001] shadow-xl"
        @submit.prevent="saveTask"
      >
        <h3 class="mt-0 mb-5 text-xl font-bold text-slate-800">
          {{ editingTask ? 'Edit Task' : 'Add Task' }}
        </h3>

        <div class="form-group mb-4">
          <label for="task-title" class="block mb-1.5 font-medium text-slate-600">Title</label>
          <input
            id="task-title"
            type="text"
            v-model.trim="form.title"
            required
            class="w-full p-3 border border-gray-200 rounded-lg text-base transition-colors focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100"
          />
        </div>

        <div class="form-group mb-4">
          <label for="task-desc" class="block mb-1.5 font-medium text-slate-600">Description</label>
          <textarea
            id="task-desc"
            v-model.trim="form.description"
            class="w-full p-3 border border-gray-200 rounded-lg text-base min-h-[100px] resize-y transition-colors focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100"
          ></textarea>
        </div>

        <div class="form-group mb-4">
          <label for="task-date" class="block mb-1.5 font-medium text-slate-600">Date</label>
          <input
            id="task-date"
            type="date"
            v-model="form.date"
            :min="todayStr"
            class="w-full p-3 border border-gray-200 rounded-lg text-base transition-colors focus:outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100"
          />
        </div>

        <div class="form-group inline flex items-center gap-2">
          <input
            type="checkbox"
            id="task-priority"
            v-model="form.priority"
            class="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
          />
          <label for="task-priority" class="font-medium text-slate-600">Priority</label>
        </div>

        <div class="modal-actions flex justify-end gap-3 mt-6">
          <button
            type="button"
            class="btn ghost px-4 py-2.5 rounded-lg cursor-pointer font-medium text-base transition-all bg-transparent text-gray-500 border border-gray-200 hover:bg-gray-50"
            @click="closeModal"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="btn primary modal-save-btn px-4 py-2.5 rounded-lg cursor-pointer font-medium text-base transition-all bg-blue-500 text-white border-none hover:bg-blue-600"
          >
            {{ editingTask ? 'Save' : 'Add' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, provide, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

import SearchBar from '@/components/SearchBar.vue'
import LogoutButton from '@/components/LogoutButton.vue'
import ProfileMenu from '@/components/ProfileMenu.vue'

import { useTasks, compareTasks } from '@/composables/useTasks'

const router = useRouter()
const route = useRoute()
const sidebarOpen = ref(false)
const showModal = ref(false)
const editingTask = ref(null)
const searchQuery = ref('')

const menuItems = [
  { label: 'Home', view: 'home', icon: 'home' },
  { label: 'Add', view: 'add', icon: 'add' },
  { label: 'All Tasks', view: 'all', icon: 'all' },
  { label: 'Priority', view: 'priority', icon: 'priority' },
  { label: 'Deadline', view: 'deadline', icon: 'deadline' },
  { label: 'Daily', view: 'daily', icon: 'daily' },
  { label: 'Completed', view: 'completed', icon: 'completed' },
]

provide('searchQuery', searchQuery)
const currentView = computed(() => {
  const p = route.path.replace('/dashboard/', '')
  return p ? p : 'home'
})

const {
  tasks,
  addTask,
  updateTask,
  deleteTask: removeTask,
  togglePriority: togglePriorityTask,
  toggleCompleted: toggleCompletedTask,
} = useTasks()

const form = ref({ title: '', description: '', priority: false, date: '' })

// Mengubah todayStr menjadi computed property agar dapat digunakan di template
const todayStr = computed(() => new Date().toISOString().slice(0, 10))

const openAdd = () => {
  // navigate to home first (don't mutate the computed `currentView` directly)
  router.push('/dashboard/home')
  editingTask.value = null
  form.value = { title: '', description: '', priority: false, date: todayStr.value }
  showModal.value = true
}

const openEdit = (task) => {
  editingTask.value = task
  form.value = {
    title: task.title,
    description: task.description,
    priority: task.priority,
    // Jika tanggal yang ada sudah lewat, gunakan hari ini
    date: task.date < todayStr.value ? todayStr.value : task.date,
  }
  showModal.value = true
}
// expose helpers to child views
provide('openEdit', openEdit)
provide('openAdd', openAdd)

const closeModal = () => {
  showModal.value = false
  editingTask.value = null
}

const saveTask = () => {
  if (!form.value.title) return
  if (editingTask.value) {
    updateTask(editingTask.value.id, form.value)
  } else {
    addTask(form.value)
  }
  closeModal()
}

const deleteTask = (id) => {
  if (!confirm('Delete this task?')) return
  removeTask(id)
}

const togglePriority = (id) => togglePriorityTask(id)
const toggleCompleted = (id) => toggleCompletedTask(id)

const logout = () => {
  localStorage.removeItem('isLogin')
  router.push('/login')
}

const selectView = (view) => {
  if (view === 'add') return openAdd()
  router.push(`/dashboard/${view === 'home' ? 'home' : view}`)
  // Close sidebar on mobile after selection
  if (window.innerWidth < 1024) {
    sidebarOpen.value = false
  }
}

const viewTitle = computed(() => {
  switch (currentView.value) {
    case 'home':
      return 'Overview'
    case 'all':
      return 'All Tasks'
    case 'deadline':
      return 'Deadlines'
    case 'daily':
      return 'Daily Tasks'
    case 'priority':
      return 'Priority Tasks'
    case 'completed':
      return 'Completed Tasks'
    case 'profile':
      return 'Profile'
    case 'theme':
      return 'Theme'
    default:
      return 'Tasks'
  }
})

const filteredTasks = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  let list = tasks.value.slice()
  if (currentView.value === 'daily') {
    list = list.filter((t) => t.date === todayStr.value)
  } else if (currentView.value === 'deadline') {
    list = list.filter((t) => t.date && t.date < todayStr.value && !t.completed)
  } else if (currentView.value === 'priority') {
    list = list.filter((t) => t.priority)
  } else if (currentView.value === 'completed') {
    list = list.filter((t) => t.completed)
  }
  if (q) {
    list = list.filter(
      (t) =>
        (t.title || '').toLowerCase().includes(q) ||
        (t.description || '').toLowerCase().includes(q),
    )
  }

  // Use shared compare function for consistent ordering
  list.sort(compareTasks)

  return list
})

const totalAll = computed(() => tasks.value.length)
const totalTodos = computed(() => tasks.value.filter((t) => !t.completed).length)
const totalPriority = computed(() => tasks.value.filter((t) => t.priority && !t.completed).length)
const totalDeadline = computed(
  () => tasks.value.filter((t) => t.date && t.date < todayStr.value && !t.completed).length,
)

const profileInitial = computed(() => {
  const name = localStorage.getItem('username') || ''
  return name ? name.trim().charAt(0).toUpperCase() : 'U'
})

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}
</script>

<style scoped>
/* Active state for sidebar navigation */
.sidebar-nav .nav-item.active .nav-btn {
  background: linear-gradient(90deg, rgba(93, 79, 246, 0.08), rgba(125, 107, 255, 0.02));
  color: var(--color-heading);
  box-shadow: 0 6px 18px rgba(91, 78, 246, 0.06);
}
</style>
