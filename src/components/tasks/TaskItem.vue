<template>
  <article :class="[
    'bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-slate-200/80 transition-all duration-300 ease-in-out relative overflow-hidden',
    { 
      'opacity-80 bg-gradient-to-br from-gray-50 to-gray-100': task.completed,
      'bg-gradient-to-br from-red-50 to-red-100 border-l-4 border-red-500': isOverdue 
    },
    'hover:-translate-y-1 hover:shadow-2xl'
  ]">
    <header class="flex items-start gap-3 mb-4">
      <button 
        :class="[
          'flex items-center justify-center w-7 h-7 rounded-full border-2 border-slate-200 text-slate-500 cursor-pointer transition-all duration-200 flex-shrink-0 mt-0.5',
          { 'bg-green-500 border-green-500 text-white': task.completed },
          'hover:bg-blue-100 hover:border-blue-500'
        ]" 
        @click="$emit('toggle-completed', task.id)" 
        :aria-label="task.completed ? 'Mark as incomplete' : 'Mark as complete'"
      >
        <svg v-if="task.completed" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
        </svg>
      </button>
      <h3 :class="[
        'text-lg font-semibold text-slate-800 flex-1 leading-tight',
        { 'line-through text-slate-400': task.completed }
      ]">{{ task.title }}</h3>
      <button 
        :class="[
          'flex items-center justify-center w-7 h-7 rounded-full border-none text-amber-400 cursor-pointer transition-all duration-200 flex-shrink-0',
          { 'text-amber-200': task.completed },
          'hover:bg-amber-100 hover:scale-110'
        ]" 
        @click="$emit('toggle-priority', task.id)" 
        :aria-label="task.priority ? 'Remove priority' : 'Set as priority'"
      >
        <svg v-if="task.priority" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
        </svg>
        <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </header>

    <p :class="[
      'text-slate-600 text-sm leading-relaxed mb-5 line-clamp-3',
      { 'line-through text-slate-400': task.completed }
    ]">{{ task.description }}</p>

    <footer class="flex flex-col gap-3 mt-auto">
      <div class="flex items-center gap-2 text-slate-500 text-sm">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
          <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2"/>
          <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2"/>
          <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>
        </svg>
        <span class="font-medium">{{ task.date || 'No date' }}</span>
        <span v-if="isOverdue" class="bg-red-500 text-white py-0.5 px-2 rounded-full text-xs font-semibold ml-2 animate-pulse" aria-hidden="true">Overdue</span>
      </div>
      <div class="flex gap-2 justify-start sm:justify-end sm:w-full">
        <button 
          class="flex items-center gap-1 py-1.5 px-3 rounded-lg text-xs font-medium cursor-pointer transition-all duration-200 border-none bg-blue-100 text-blue-500 hover:bg-blue-200 hover:-translate-y-0.5" 
          @click="$emit('edit', task)"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M18.5 2.50001C18.8978 2.10219 19.4374 1.87869 20 1.87869C20.5626 1.87869 21.1022 2.10219 21.5 2.50001C21.8978 2.89784 22.1213 3.4374 22.1213 4.00001C22.1213 4.56262 21.8978 5.10219 21.5 5.50001L12 15L8 16L9 12L18.5 2.50001Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Edit</span>
        </button>
        <button 
          class="flex items-center gap-1 py-1.5 px-3 rounded-lg text-xs font-medium cursor-pointer transition-all duration-200 border-none bg-red-100 text-red-500 hover:bg-red-200 hover:-translate-y-0.5" 
          @click="$emit('delete', task.id)"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="2"/>
            <path d="M19 6V20C19 21 18 22 17 22H7C6 22 5 21 5 20V6M8 6V4C8 3 9 2 10 2H14C15 2 16 3 16 4V6" stroke="currentColor" stroke-width="2"/>
          </svg>
          <span>Delete</span>
        </button>
      </div>
    </footer>
  </article>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ task: Object })
const isOverdue = computed(
  () =>
    props.task.date &&
    props.task.date < new Date().toISOString().slice(0, 10) &&
    !props.task.completed,
)
</script>