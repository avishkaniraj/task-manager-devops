
// In-memory data store
let tasks = [];
let nextId = 1;

// Retrieve all tasks
function getAllTasks() {
    return tasks;
}

// Retrieve a task by ID
function getTaskById(id) {
    return tasks.find(task => task.id === id);
}

// Create a new task
function createTask(data) {
    const task = {
        id: nextId++,
        title: data.title,
        description: data.description || '',
        status: data.status || 'pending'
    };

    tasks.push(task);

    return task;
}

// Update an existing task
function updateTask(id, data) {
    const task = getTaskById(id);

    if (!task) {
        return null;
    }

    task.title = data.title;
    task.description = data.description || '';
    task.status = data.status || 'pending';

    return task;
}

// Delete a task
function deleteTask(id) {
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return false;
    }

    tasks.splice(index, 1);

    return true;
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
