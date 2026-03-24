const fs = require('fs');
const path = require('path');

function initializeTasks() {
  try {
    const data = fs.readFileSync(path.join(__dirname, '../../task.json'), 'utf8');
    const parsed = JSON.parse(data);
    return parsed.tasks || [];
  } catch (error) {
    console.error('Error loading task.json:', error.message);
    return [];
  }
}

module.exports = { initializeTasks };

