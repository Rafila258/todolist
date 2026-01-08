import { ref } from 'vue'

export type Task = {
  id: number
  title: string
  description?: string
  priority?: boolean
  date?: string
  completed?: boolean
}

export function useTasks() {
  const tasks = ref<Task[]>([])

  const loadTasks = () => {
    try {
      const raw = localStorage.getItem('tasks')
      tasks.value = raw ? (JSON.parse(raw) as Task[]) : []
    } catch (e) {
      tasks.value = []
    }
  }

  const saveTasks = () => localStorage.setItem('tasks', JSON.stringify(tasks.value))

  const addTask = (task: Omit<Task, 'id' | 'completed'> | Partial<Task>) => {
    const newTask: Task = {
      id: Date.now(),
      title: task.title || '',
      description: task.description || '',
      priority: !!task.priority,
      date: task.date || '',
      completed: false,
    }
    tasks.value.unshift(newTask)
    saveTasks()
  }

  const updateTask = (id: number, data: Partial<Task>) => {
    const idx = tasks.value.findIndex((t) => t.id === id)
    if (idx !== -1) {
      const prev = tasks.value[idx]!
      tasks.value[idx] = {
        id: prev.id,
        title: data.title ?? prev.title,
        description: data.description ?? prev.description,
        priority: data.priority ?? prev.priority,
        date: data.date ?? prev.date,
        completed: data.completed ?? prev.completed,
      }
      saveTasks()
    }
  }

  const deleteTask = (id: number) => {
    tasks.value = tasks.value.filter((t) => t.id !== id)
    saveTasks()
  }

  const togglePriority = (id: number) => {
    const t = tasks.value.find((x) => x.id === id)
    if (t) {
      t.priority = !t.priority
      saveTasks()
    }
  }

  const toggleCompleted = (id: number) => {
    const idx = tasks.value.findIndex((x) => x.id === id)
    if (idx === -1) return
    const t = tasks.value[idx]
    if (!t) return
    t.completed = !t.completed
    if (t.completed) {
      tasks.value.splice(idx, 1)
      tasks.value.push(t)
    }
    saveTasks()
  }

  loadTasks()

  return {
    tasks,
    loadTasks,
    saveTasks,
    addTask,
    updateTask,
    deleteTask,
    togglePriority,
    toggleCompleted,
  }
}

export function compareTasks(a: Task, b: Task): number {
  const today = new Date().toISOString().slice(0, 10)
  const aCompleted = !!a.completed
  const bCompleted = !!b.completed
  // completed last
  if (aCompleted !== bCompleted) return aCompleted ? 1 : -1

  const aPriority = !!a.priority
  const bPriority = !!b.priority
  // priority first
  if (aPriority !== bPriority) return aPriority ? -1 : 1

  const aOver = !!a.date && a.date < today && !aCompleted
  const bOver = !!b.date && b.date < today && !bCompleted
  // overdue after priority
  if (aOver !== bOver) return aOver ? -1 : 1

  const aHas = !!a.date
  const bHas = !!b.date
  // sort by earliest dates first
  if (aHas && bHas) {
    if (a.date! < b.date!) return -1
    if (a.date! > b.date!) return 1
    return 0
  }
  if (aHas && !bHas) return -1
  if (!aHas && bHas) return 1

  // fallback: older id first
  return a.id - b.id
}
