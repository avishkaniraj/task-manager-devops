const request = require('supertest');

let app;

describe('Task Manager API', () => {

    describe('Task API Validation and Error Handling', () => {

    beforeEach(() => {
        jest.resetModules();
        app = require('../../src/app');
    });

    test('POST should reject a missing title', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({
                description: 'Missing title'
            });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Title is required');
    });

    test('POST should reject an empty title', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ title: '' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Title is required');
    });

    test('POST should reject a whitespace-only title', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ title: '   ' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Title is required');
    });

    test('POST should reject a numeric title', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ title: 123 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Title is required');
    });

    test('POST should reject an invalid description', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({
                title: 'Learn Docker',
                description: 123
            });

        expect(response.status).toBe(400);
        expect(response.body.error)
            .toBe('Description must be a string');
    });

    test('POST should reject an invalid status', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({
                title: 'Learn Docker',
                status: 'finished'
            });

        expect(response.status).toBe(400);
        expect(response.body.error)
            .toBe('Invalid task status');
    });

    test('GET should reject an invalid task ID', async () => {
        const response = await request(app)
            .get('/api/tasks/abc');

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid task ID');
    });

    test('PUT should reject an invalid task ID', async () => {
        const response = await request(app)
            .put('/api/tasks/-1')
            .send({ title: 'Updated task' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid task ID');
    });

    test('DELETE should reject an invalid task ID', async () => {
        const response = await request(app)
            .delete('/api/tasks/0');

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid task ID');
    });

    test('GET should return 404 for a nonexistent task', async () => {
        const response = await request(app)
            .get('/api/tasks/999');

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Task not found');
    });

    test('PUT should return 404 for a nonexistent task', async () => {
        const response = await request(app)
            .put('/api/tasks/999')
            .send({
                title: 'Updated task',
                status: 'completed'
            });

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Task not found');
    });

    test('DELETE should return 404 for a nonexistent task', async () => {
        const response = await request(app)
            .delete('/api/tasks/999');

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Task not found');
    });

});

    beforeEach(() => {
        jest.resetModules();
        app = require('../../src/app');
    });

    // Test 1: Root endpoint
    test('GET / should return welcome message', async () => {
        const response = await request(app)
            .get('/');

        expect(response.status).toBe(200);
        expect(response.body.message)
            .toBe('Welcome to Task Manager DevOps API');
    });

    // Test 2: Health check
    test('GET /health should return healthy status', async () => {
        const response = await request(app)
            .get('/health');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            status: 'healthy',
            application: 'task-manager',
            version: '1.0.0'
        });
    });

    // Test 3: Retrieve empty task list
    test('GET /api/tasks should return an empty array', async () => {
        const response = await request(app)
            .get('/api/tasks');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    // Test 4: Create a task
    test('POST /api/tasks should create a task', async () => {
        const task = {
            title: 'Learn GitHub Actions',
            description: 'Build CI/CD pipeline',
            status: 'pending'
        };

        const response = await request(app)
            .post('/api/tasks')
            .send(task);

        expect(response.status).toBe(201);

        expect(response.body).toEqual({
            id: 1,
            ...task
        });
    });

    // Test 5: Retrieve all tasks
    test('GET /api/tasks should return existing tasks', async () => {
        await request(app)
            .post('/api/tasks')
            .send({ title: 'Learn Docker' });

        await request(app)
            .post('/api/tasks')
            .send({ title: 'Learn Kubernetes' });

        const response = await request(app)
            .get('/api/tasks');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);
    });

    // Test 6: Retrieve a specific task
    test('GET /api/tasks/:id should return a task', async () => {
        const created = await request(app)
            .post('/api/tasks')
            .send({ title: 'Learn Jest' });

        const response = await request(app)
            .get(`/api/tasks/${created.body.id}`);

        expect(response.status).toBe(200);
        expect(response.body).toEqual(created.body);
    });

    // Test 7: Update a task
    test('PUT /api/tasks/:id should update a task', async () => {
        const created = await request(app)
            .post('/api/tasks')
            .send({ title: 'Learn Docker' });

        const response = await request(app)
            .put(`/api/tasks/${created.body.id}`)
            .send({
                title: 'Learn Docker',
                description: 'Practice containers',
                status: 'completed'
            });

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('completed');
        expect(response.body.description)
            .toBe('Practice containers');
    });

    // Test 8: Delete a task
    test('DELETE /api/tasks/:id should delete a task', async () => {
        const created = await request(app)
            .post('/api/tasks')
            .send({ title: 'Learn CI/CD' });

        const response = await request(app)
            .delete(`/api/tasks/${created.body.id}`);

        expect(response.status).toBe(204);

        const verification = await request(app)
            .get(`/api/tasks/${created.body.id}`);

        expect(verification.status).toBe(404);
    });

});