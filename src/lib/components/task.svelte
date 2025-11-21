<script>
  import { taskStore } from "../store/taskStore";

  // Subscribe to the store using Svelte 5 runes
  let tasks = $state([]);
  let showAddModal = $state(false);
  let newTask = $state({
    title: "",
    description: "",
    dueDate: "",
  });

  // Subscribe to store updates
  $effect(() => {
    const unsubscribe = taskStore.subscribe((value) => {
      tasks = value;
    });
    return unsubscribe;
  });

  function handleToggle(id) {
    taskStore.toggleTask(id);
  }

  function handleDelete(id) {
    taskStore.deleteTask(id);
  }

  function openAddModal() {
    showAddModal = true;
  }

  function closeAddModal() {
    showAddModal = false;
    newTask = { title: "", description: "", dueDate: "" };
  }

  function handleAddTask() {
    if (!newTask.title.trim()) return;
    
    taskStore.addTask({
      title: newTask.title.trim(),
      description: newTask.description.trim(),
      dueDate: newTask.dueDate || "No due date",
      completed: false,
    });
    
    closeAddModal();
  }
</script>

<!-- Add Task Modal -->
{#if showAddModal}
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
      <div class="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
        <h2 class="text-xl font-bold text-white">Add New Task</h2>
      </div>
      
      <div class="p-6 space-y-4">
        <div>
          <label for="title" class="block text-sm font-medium text-gray-700 mb-1">
            Title *
          </label>
          <input
            id="title"
            type="text"
            bind:value={newTask.title}
            placeholder="Enter task title"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>
        
        <div>
          <label for="description" class="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            bind:value={newTask.description}
            placeholder="Enter task description"
            rows="3"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
          ></textarea>
        </div>
        
        <div>
          <label for="dueDate" class="block text-sm font-medium text-gray-700 mb-1">
            Due Date
          </label>
          <input
            id="dueDate"
            type="date"
            bind:value={newTask.dueDate}
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>
      </div>
      
      <div class="px-6 py-4 bg-gray-50 flex justify-end gap-3">
        <button
          onclick={closeAddModal}
          class="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          onclick={handleAddTask}
          disabled={!newTask.title.trim()}
          class="px-4 py-2 text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add Task
        </button>
      </div>
    </div>
  </div>
{/if}

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
  <div class="max-w-4xl mx-auto">
    <!-- Header -->
    <div class="mb-8 flex items-center justify-between">
      <div>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">My Tasks</h1>
        <p class="text-gray-600">
          You have {tasks.filter((t) => !t.completed).length} pending tasks
        </p>
      </div>

      <button
        onclick={openAddModal}
        class="text-2xl font-bold text-blue-600 cursor-pointer hover:text-blue-700 transition-colors"
      >
        Add Task
      </button>
    </div>

    {#if tasks.length === 0}
      <!-- Empty State -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <div class="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">No tasks yet</h3>
        <p class="text-gray-600 mb-4">Add your first task to get started!</p>
        <button
          onclick={openAddModal}
          class="px-6 py-2 text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium"
        >
          Add Your First Task
        </button>
      </div>
    {:else}
      <!-- Tasks -->
      <div class="grid gap-4">
        {#each tasks as task (task.id)}
          <div class="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden {task.completed ? 'opacity-60' : ''}">
            <div class="p-6">
              <div class="flex items-start gap-4">
                <!-- Checkbox -->
                <div class="flex-shrink-0 pt-1">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onchange={() => handleToggle(task.id)}
                    class="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-0 cursor-pointer"
                  />
                </div>
                <!-- Task Content -->
                <div class="flex-1 min-w-0">
                  <h3 class="text-lg font-semibold text-gray-900 mb-2 {task.completed ? 'line-through' : ''}">
                    {task.title}
                  </h3>
                  <p class="text-gray-600 mb-3 {task.completed ? 'line-through' : ''}">
                    {task.description}
                  </p>
                  <div class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span class="text-sm text-gray-500">Due: {task.dueDate}</span>
                  </div>
                </div>
                <!-- Delete Button -->
                <button
                  onclick={() => handleDelete(task.id)}
                  class="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  aria-label="Delete task"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
              {#if task.completed}
                <div class="mt-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  Completed
                </div>
              {/if}
            </div>
          </div>
        {/each}
      </div>

      <div class="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div class="flex items-center justify-between text-sm">
          <div class="flex items-center gap-6">
            <div>
              <span class="text-gray-600">Total:</span>
              <span class="font-semibold text-gray-900 ml-2">{tasks.length}</span>
            </div>
            <div>
              <span class="text-gray-600">Completed:</span>
              <span class="font-semibold text-green-600 ml-2">{tasks.filter((t) => t.completed).length}</span>
            </div>
            <div>
              <span class="text-gray-600">Pending:</span>
              <span class="font-semibold text-indigo-600 ml-2">{tasks.filter((t) => !t.completed).length}</span>
            </div>
          </div>
          <div class="text-gray-500">
            {Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100)}% Complete
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>