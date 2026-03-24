let tasks = [];

function getNextTaskId() {
  const usedIds = new Set(tasks.map(task => task.id));
  let nextId = 1;

  while (usedIds.has(nextId)) {
    nextId += 1;
  }

  return nextId;
}

function parseCompletedFilter(value) {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    const normalized = value.toLowerCase();
    if (normalized === 'true') return true;
    if (normalized === 'false') return false;
  }

  return undefined;
}

function setTasks(initialTasks) {
  tasks = [...initialTasks];
}

function getAllTasks(filter = {}) {
  let filtered = [...tasks];
  const completedFilter = parseCompletedFilter(filter.completed);
  if (completedFilter !== undefined) {
    filtered = filtered.filter(task => task.completed === completedFilter);
  }
  if (filter.title) {
    filtered = filtered.filter(task => task.title.toLowerCase().includes(filter.title.toLowerCase()));
  }
  return filtered;
}

function getTaskById(id) {
  return tasks.find(task => task.id === parseInt(id));
}

function createTask(task) {
  const newTask = { ...task, id: getNextTaskId() };
  tasks.push(newTask);
  return newTask;
}

function updateTask(id, updatedTask) {
  const index = tasks.findIndex(task => task.id === parseInt(id));
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updatedTask };
    return tasks[index];
  }
  return null;
}

function deleteTask(id) {
  const index = tasks.findIndex(task => task.id === parseInt(id));
  if (index !== -1) {
    return tasks.splice(index, 1)[0];
  }
  return null;
}

module.exports = { setTasks, getAllTasks, getTaskById, createTask, updateTask, deleteTask };

