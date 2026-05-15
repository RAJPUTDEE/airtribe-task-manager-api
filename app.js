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

const initialTasksPromise = initializeTasks().then((initialTasks) => {
    tasksModel.setTasks(initialTasks);
});

// Logging middleware
app.use(logger);

app.use(async (req, res, next) => {
    try {
        await initialTasksPromise;
        next();
    } catch (error) {
        next(error);
    }
});

// Routes
app.use('/tasks', tasksRoutes);

// Error handling middleware
app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something bad happened', err);
        }
        console.log(`Server is listening on ${port}`);
    });
}

module.exports = app;