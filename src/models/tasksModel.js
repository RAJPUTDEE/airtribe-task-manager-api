let tasks = [];

function setTasks(initialTasks) {
  tasks = [...initialTasks];
}

function getAllTasks(filter = {}) {
  let filtered = [...tasks];
  if (filter.completed !== undefined) {
    filtered = filtered.filter(task => task.completed === (filter.completed === 'true'));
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
  const newTask = { ...task, id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1 };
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

