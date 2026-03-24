function validateTask(task) {
  const errors = [];
  if (!task.title || typeof task.title !== 'string' || task.title.trim().length === 0) {
    errors.push('Title is required and must be a non-empty string');
  }
  if (!task.description || typeof task.description !== 'string' || task.description.trim().length === 0) {
    errors.push('Description is required and must be a non-empty string');
  }
  if (task.completed !== undefined && typeof task.completed !== 'boolean') {
    errors.push('Completed must be a boolean');
  }
  return errors.length ? errors : null;
}

module.exports = { validateTask };

