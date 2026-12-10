let taskService;

describe('Task Service', () => {

    // Reset in-memory data before every test
    beforeEach(() => {
        jest.resetModules();
        taskService = require('../../src/services/taskService');
    });

    test('should return an empty task list initially', () => {
        const tasks = taskService.getAllTasks();

        expect(tasks).toEqual([]);
    });

    test('should create a new task', () => {
        const task = taskService.createTask({
            title: 'Learn GitHub Actions',
            description: 'Build CI/CD pipeline',
            status: 'pending'
        });

        expect(task).toEqual({
            id: 1,
            title: 'Learn GitHub Actions',
            description: 'Build CI/CD pipeline',
            status: 'pending'
        });
    });

    test('should assign default values to a new task', () => {
        const task = taskService.createTask({
            title: 'Learn Docker'
        });

        expect(task.description).toBe('');
        expect(task.status).toBe('pending');
    });

    test('should generate unique task IDs', () => {
        const task1 = taskService.createTask({
            title: 'Task 1'
        });

        const task2 = taskService.createTask({
            title: 'Task 2'
        });

        expect(task1.id).toBe(1);
        expect(task2.id).toBe(2);
    });

    test('should retrieve all tasks', () => {
        taskService.createTask({ title: 'Task 1' });
        taskService.createTask({ title: 'Task 2' });

        const tasks = taskService.getAllTasks();

        expect(tasks).toHaveLength(2);
    });

    test('should retrieve a task by ID', () => {
        const createdTask = taskService.createTask({
            title: 'Learn Jest'
        });

        const task = taskService.getTaskById(createdTask.id);

        expect(task).toEqual(createdTask);
    });

    test('should return undefined for a nonexistent task', () => {
        const task = taskService.getTaskById(999);

        expect(task).toBeUndefined();
    });

    test('should update an existing task', () => {
        const task = taskService.createTask({
            title: 'Learn Docker'
        });

        const updatedTask = taskService.updateTask(task.id, {
            title: 'Learn Docker',
            description: 'Practice containers',
            status: 'completed'
        });

        expect(updatedTask.status).toBe('completed');
        expect(updatedTask.description).toBe('Practice containers');

        const storedTask = taskService.getTaskById(task.id);

        expect(storedTask).toEqual(updatedTask);
    });

    test('should return null when updating a nonexistent task', () => {
        const result = taskService.updateTask(999, {
            title: 'Unknown task'
        });

        expect(result).toBeNull();
    });

    test('should delete an existing task', () => {
        const task = taskService.createTask({
            title: 'Learn CI/CD'
        });

        const result = taskService.deleteTask(task.id);

        expect(result).toBe(true);
        expect(taskService.getAllTasks()).toHaveLength(0);
    });

    test('should return false when deleting a nonexistent task', () => {
        const result = taskService.deleteTask(999);

        expect(result).toBe(false);
    });

});