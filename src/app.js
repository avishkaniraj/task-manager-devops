const express = require('express');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// JSON middleware
app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Task Manager DevOps API'
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        application: 'task-manager',
        version: '1.0.0'
    });
});

// Task API routes
app.use('/api/tasks', taskRoutes);

module.exports = app;