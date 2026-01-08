<template>
  <div class="p-2 px-1">
    <div class="flex items-center justify-between bg-gradient-to-b from-[rgba(91,78,246,0.06)] to-[rgba(125,107,255,0.02)] rounded-[14px] p-[18px] mb-4 shadow-[0_8px_30px_rgba(91,78,246,0.06)]">
      <div class="hero-left">
        <h2 class="m-0 text-xl font-extrabold">Welcome back</h2>
        <p class="text-[#6b7280] mt-1.5">Here's a quick, elegant overview of your tasks.</p>
      </div>
      <div class="hero-right">
        <button class="bg-transparent border border-[rgba(91,78,246,0.12)] py-2 px-3 rounded-[10px] text-[#5b4ef6] font-bold" @click="goto('all')" aria-label="View all tasks">
          View tasks
        </button>
      </div>
    </div>

    <div class="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
      <div
        class="bg-gradient-to-b from-white to-[#fbfdff] p-4 rounded-xl cursor-pointer border border-[rgba(12,14,20,0.04)] shadow-[0_8px_20px_rgba(12,14,20,0.04)] transition-all duration-150 hover:-translate-y-[6px] hover:shadow-[0_12px_30px_rgba(12,14,20,0.06)]"
        @click="goto('all')"
        role="button"
        tabindex="0"
        aria-label="View all tasks"
      >
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-[10px] inline-flex items-center justify-center bg-gradient-to-b from-[rgba(91,78,246,0.12)] to-[rgba(125,107,255,0.04)] text-lg" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="3"
                width="7"
                height="7"
                rx="1.5"
                stroke="currentColor"
                stroke-width="1.4"
              />
              <rect
                x="14"
                y="3"
                width="7"
                height="7"
                rx="1.5"
                stroke="currentColor"
                stroke-width="1.4"
              />
              <rect
                x="3"
                y="14"
                width="7"
                height="7"
                rx="1.5"
                stroke="currentColor"
                stroke-width="1.4"
              />
              <rect
                x="14"
                y="14"
                width="7"
                height="7"
                rx="1.5"
                stroke="currentColor"
                stroke-width="1.4"
              />
            </svg>
          </div>
          <div class="text-[#6b7280] font-bold">All Tasks</div>
        </div>
        <div class="text-[1.6rem] font-black mt-3">{{ totalAll }}</div>
      </div>

      <div
        class="bg-gradient-to-b from-white to-[#fbfdff] p-4 rounded-xl cursor-pointer border border-[rgba(12,14,20,0.04)] shadow-[0_8px_20px_rgba(12,14,20,0.04)] transition-all duration-150 hover:-translate-y-[6px] hover:shadow-[0_12px_30px_rgba(12,14,20,0.06)]"
        @click="goto('all')"
        role="button"
        tabindex="0"
        aria-label="View all tasks (remaining)"
      >
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-[10px] inline-flex items-center justify-center bg-gradient-to-b from-[rgba(91,78,246,0.12)] to-[rgba(125,107,255,0.04)] text-lg" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 6h8"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8 12h8"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8 18h8"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="text-[#6b7280] font-bold">Todo</div>
        </div>
        <div class="text-[1.6rem] font-black mt-3">{{ totalTodos }}</div>
      </div>

      <div
        class="bg-gradient-to-b from-white to-[#fbfdff] p-4 rounded-xl cursor-pointer border border-[rgba(12,14,20,0.04)] shadow-[0_8px_20px_rgba(12,14,20,0.04)] transition-all duration-150 hover:-translate-y-[6px] hover:shadow-[0_12px_30px_rgba(12,14,20,0.06)]"
        @click="goto('priority')"
        role="button"
        tabindex="0"
        aria-label="View priority tasks"
      >
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-[10px] inline-flex items-center justify-center bg-gradient-to-b from-[rgba(91,78,246,0.12)] to-[rgba(125,107,255,0.04)] text-lg" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 17.3L6.82 20l1.18-6.36L3.82 9.24l6.46-.56L12 2l1.72 6.68 6.46.56-4.18 4.4L17.18 20 12 17.3z"
                stroke="currentColor"
                stroke-width="1.2"
                fill="none"
              />
            </svg>
          </div>
          <div class="text-[#6b7280] font-bold">Priority</div>
        </div>
        <div class="text-[1.6rem] font-black mt-3">{{ totalPriority }}</div>
      </div>

      <div
        class="bg-gradient-to-b from-white to-[#fbfdff] p-4 rounded-xl cursor-pointer border border-[rgba(12,14,20,0.04)] shadow-[0_8px_20px_rgba(12,14,20,0.04)] transition-all duration-150 hover:-translate-y-[6px] hover:shadow-[0_12px_30px_rgba(12,14,20,0.06)]"
        @click="goto('deadline')"
        role="button"
        tabindex="0"
        aria-label="View overdue tasks"
      >
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-[10px] inline-flex items-center justify-center bg-gradient-to-b from-[rgba(91,78,246,0.12)] to-[rgba(125,107,255,0.04)] text-lg" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.4" />
              <path
                d="M12 8v5l3 2"
                stroke="currentColor"
                stroke-width="1.4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="text-[#6b7280] font-bold">Overdue</div>
        </div>
        <div class="text-[1.6rem] font-black mt-3">{{ totalDeadline }}</div>
      </div>
    </div>

    <!-- Modern Deadline Section -->
    <div class="mt-8">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-gray-800 flex items-center">
          <span class="mr-2">Overdue Tasks</span>
          <span v-if="overdueTasks.length > 0" class="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full">{{ overdueTasks.length }}</span>
        </h2>
        <button v-if="overdueTasks.length > 0" @click="goto('deadline')" class="text-sm text-blue-500 hover:text-blue-600 font-medium flex items-center">
          View all
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
      
      <div class="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-6 min-h-[200px] border border-gray-100">
        <div v-if="overdueTasks.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(task, index) in overdueTasks" 
            :key="task.id" 
            class="group relative overflow-hidden rounded-xl bg-gradient-to-br from-red-50 to-red-100 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            @click="openEdit(task)"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="p-5">
              <!-- Priority button at top right corner -->
              <button 
                class="absolute top-3 right-3 flex items-center justify-center w-9 h-9 rounded-full border-none text-amber-400 cursor-pointer transition-all duration-200 flex-shrink-0 hover:bg-amber-50 z-10"
                @click.stop="togglePriority(task.id)"
              >
                <svg v-if="task.priority" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 17.3L6.82 20l1.18-6.36L3.82 9.24l6.46-.56L12 2l1.72 6.68 6.46.56-4.18 4.4L17.18 20 12 17.3z"/>
                </svg>
                <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 17.3L6.82 20l1.18-6.36L3.82 9.24l6.46-.56L12 2l1.72 6.68 6.46.56-4.18 4.4L17.18 20 12 17.3z"/>
                </svg>
              </button>
              
              <!-- Header with checkbox and title -->
              <div class="flex items-start justify-between mb-3">
                <div class="flex items-center">
                  <!-- Circular checkbox -->
                  <div 
                    @click.stop="toggleCompleted(task.id)"
                    class="w-6 h-6 rounded-full border-2 border-red-300 mr-3 flex items-center justify-center transition-all duration-200 hover:border-red-500 hover:bg-red-100"
                  >
                    <svg v-if="task.completed" class="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                  </div>
                  <h3 class="font-semibold text-gray-800 text-lg pr-2">{{ task.title }}</h3>
                </div>
                
                <!-- Priority badge -->
                <span 
                  v-if="task.priority" 
                  class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-red-100 to-pink-100 text-red-700 flex-shrink-0"
                >
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  Priority
                </span>
              </div>
              
              <!-- Description -->
              <p v-if="task.description" class="text-gray-600 text-sm mb-4 line-clamp-2">{{ task.description }}</p>
              
              <!-- Footer with date -->
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center">
                  <svg class="w-4 h-4 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-sm text-red-600 font-medium">Overdue: {{ formatDate(task.date) }}</span>
                </div>
              </div>
              
              <!-- Action buttons on the right side -->
              <div class="flex justify-end gap-2">
                <button 
                  @click.stop="openEdit(task)" 
                  class="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                  aria-label="Edit task"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                </button>
                <button 
                  @click.stop="deleteTask(task.id)" 
                  class="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                  aria-label="Delete task"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="flex flex-col items-center justify-center h-full min-h-[200px] text-center p-8">
          <div class="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mb-4">
            <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-semibold text-gray-700 mb-2">All caught up!</h3>
          <p class="text-gray-500 max-w-md">You don't have any overdue tasks. Keep up the good work!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTasks } from '@/composables/useTasks'

const { tasks, toggleCompleted, deleteTask } = useTasks()
const router = useRouter()

const totalAll = computed(() => tasks.value.length)
const totalTodos = computed(() => tasks.value.filter((t) => !t.completed).length)
const totalPriority = computed(() => tasks.value.filter((t) => t.priority && !t.completed).length)
const totalDeadline = computed(
  () =>
    tasks.value.filter(
      (t) => t.date && t.date < new Date().toISOString().slice(0, 10) && !t.completed,
    ).length,
)

// Computed property for overdue tasks
const overdueTasks = computed(() => {
  return tasks.value
    .filter((t) => t.date && t.date < new Date().toISOString().slice(0, 10) && !t.completed)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
})

// Format date function
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const options = { month: 'short', day: 'numeric', year: 'numeric' }
  return date.toLocaleDateString('en-US', options)
}

const goto = (view) => router.push(`/dashboard/${view}`)

// Function to open edit modal
const openEdit = (task) => {
  // This would typically open a modal, but we'll just navigate to edit view
  router.push(`/dashboard/edit/${task.id}`)
}

// Toggle priority function
const togglePriority = (id) => {
  const task = tasks.value.find(t => t.id === id)
  if (task) {
    task.priority = !task.priority
    // You can add code here to save the change to your backend
  }
}
</script>

<style scoped>
/* Add animation for cards */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.grid > div {
  animation: fadeInUp 0.5s ease-out forwards;
  opacity: 0;
}

/* Line clamp for description */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>