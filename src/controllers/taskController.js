const taskService = require('../services/taskService');

// Allowed task statuses
const validStatuses = ['pending', 'in-progress', 'completed'];

// Validate task ID
function isValidId(id) {
    return Number.isSafeInteger(id) && id > 0;
}

// Validate task data
function validateTask(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return 'Task data must be an object';
    }

    if (typeof data.title !== 'string' || !data.title.trim()) {
        return 'Title is required';
    }

    if (
        data.description !== undefined &&
        typeof data.description !== 'string'
    ) {
        return 'Description must be a string';
    }

    if (
        data.status !== undefined &&
        !validStatuses.includes(data.status)
    ) {
        return 'Invalid task status';
    }

    return null;
}

// GET all tasks
function getAllTasks(req, res, next) {
    try {
        const tasks = taskService.getAllTasks();

        return res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
}

// GET task by ID
function getTaskById(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                error: 'Invalid task ID'
            });
        }

        const task = taskService.getTaskById(id);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        return res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

// POST create a task
function createTask(req, res, next) {
    try {
        const validationError = validateTask(req.body);

        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        const task = taskService.createTask(req.body);

        return res.status(201).json(task);
    } catch (error) {
        next(error);
    }
}

// PUT update a task
function updateTask(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                error: 'Invalid task ID'
            });
        }

        const validationError = validateTask(req.body);

        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        const task = taskService.updateTask(id, req.body);

        if (!task) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        return res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

// DELETE a task
function deleteTask(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                error: 'Invalid task ID'
            });
        }

        const deleted = taskService.deleteTask(id);

        if (!deleted) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        return res.status(204).send();
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};