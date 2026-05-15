const fs = require('fs/promises');
const path = require('path');

async function initializeTasks() {
  try {
    const data = await fs.readFile(path.join(__dirname, '../../task.json'), 'utf8');
    const parsed = JSON.parse(data);
    return parsed.tasks || [];
  } catch (error) {
    console.error('Error loading task.json:', error.message);
    return [];
  }
}

module.exports = { initializeTasks };

