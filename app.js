const express = require('express');
const app = express();
const port = 3000;

const { initializeTasks } = require('./src/init/dataInit');
const tasksModel = require('./src/models/tasksModel');
const logger = require('./src/middleware/logger');
const { errorHandler, notFoundHandler } = require('./src/middleware/errorHandler');
const tasksRoutes = require('./src/routes/tasksRoutes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Load initial tasks from task.json and store in-memory
// Note: All subsequent operations use in-memory storage only (no database)
tasksModel.setTasks(initializeTasks());

// Logging middleware
app.use(logger);

// Routes
app.use('/tasks', tasksRoutes);

// Error handling middleware
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});



module.exports = app;