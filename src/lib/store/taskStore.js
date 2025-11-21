import { writable } from "svelte/store";

export const initialTasks = [
  {
    id: 1,
    title: "Complete Svelte tutorial",
    description: "Learn about runes and modern Svelte patterns",
    completed: false,
    dueDate: "2025-10-30",
  },
  {
    id: 2,
    title: "Build a todo app",
    description: "Practice what I've learned",
    completed: false,
    dueDate: "2025-11-05",
  },
  {
    id: 3,
    title: "Read Svelte documentation",
    description: "Deep dive into stores and reactivity",
    completed: true,
    dueDate: "2025-10-25",
  },
];

function createTaskStore() {
  const { subscribe, set, update } = writable(initialTasks);

  return {
    subscribe,
    addTask: (task) =>
      update((tasks) => [...tasks, { ...task, id: Date.now() }]),
    toggleTask: (id) =>
      update((tasks) =>
        tasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      ),
    deleteTask: (id) =>
      update((tasks) => tasks.filter((task) => task.id !== id)),
    reset: () => set(initialTasks),
  };
}

export const taskStore = createTaskStore();
