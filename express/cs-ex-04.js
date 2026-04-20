// Express Case Study 4: RESTful API Design
// This case study demonstrates RESTful conventions and HTTP methods

const express = require('express');
const app = express();
const port = 3003;

app.use(express.json());

// In-memory data store (in a real app, this would be a database)
let tasks = [
    { id: 1, title: 'Learn Express', completed: true, createdAt: new Date() },
    { id: 2, title: 'Build REST API', completed: false, createdAt: new Date() },
    { id: 3, title: 'Test endpoints', completed: false, createdAt: new Date() }
];

let nextId = 4;

// Helper function to find task by ID
const findTaskById = (id) => tasks.find(task => task.id === parseInt(id));

// GET /tasks - Retrieve all tasks
app.get('/tasks', (req, res) => {
    const { completed, limit } = req.query;

    let filteredTasks = tasks;

    // Filter by completion status
    if (completed !== undefined) {
        const isCompleted = completed === 'true';
        filteredTasks = tasks.filter(task => task.completed === isCompleted);
    }

    // Apply limit
    if (limit) {
        filteredTasks = filteredTasks.slice(0, parseInt(limit));
    }

    res.json({
        success: true,
        data: filteredTasks,
        count: filteredTasks.length,
        total: tasks.length
    });
});

// GET /tasks/:id - Retrieve a specific task
app.get('/tasks/:id', (req, res) => {
    const task = findTaskById(req.params.id);

    if (!task) {
        return res.status(404).json({
            success: false,
            error: 'Task not found'
        });
    }

    res.json({
        success: true,
        data: task
    });
});

// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
    const { title, completed = false } = req.body;

    if (!title || typeof title !== 'string') {
        return res.status(400).json({
            success: false,
            error: 'Title is required and must be a string'
        });
    }

    const newTask = {
        id: nextId++,
        title: title.trim(),
        completed: Boolean(completed),
        createdAt: new Date()
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        data: newTask,
        message: 'Task created successfully'
    });
});

// PUT /tasks/:id - Update a task completely
app.put('/tasks/:id', (req, res) => {
    const task = findTaskById(req.params.id);

    if (!task) {
        return res.status(404).json({
            success: false,
            error: 'Task not found'
        });
    }

    const { title, completed } = req.body;

    if (!title || typeof title !== 'string') {
        return res.status(400).json({
            success: false,
            error: 'Title is required and must be a string'
        });
    }

    task.title = title.trim();
    task.completed = Boolean(completed);

    res.json({
        success: true,
        data: task,
        message: 'Task updated successfully'
    });
});

// PATCH /tasks/:id - Update a task partially
app.patch('/tasks/:id', (req, res) => {
    const task = findTaskById(req.params.id);

    if (!task) {
        return res.status(404).json({
            success: false,
            error: 'Task not found'
        });
    }

    const { title, completed } = req.body;

    if (title !== undefined) {
        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                success: false,
                error: 'Title must be a non-empty string'
            });
        }
        task.title = title.trim();
    }

    if (completed !== undefined) {
        task.completed = Boolean(completed);
    }

    res.json({
        success: true,
        data: task,
        message: 'Task updated successfully'
    });
});

// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
    const taskIndex = tasks.findIndex(task => task.id === parseInt(req.params.id));

    if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Task not found'
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.json({
        success: true,
        data: deletedTask,
        message: 'Task deleted successfully'
    });
});

// DELETE /tasks - Delete all completed tasks
app.delete('/tasks', (req, res) => {
    const initialCount = tasks.length;
    tasks = tasks.filter(task => !task.completed);
    const deletedCount = initialCount - tasks.length;

    res.json({
        success: true,
        message: `${deletedCount} completed tasks deleted`,
        remaining: tasks.length
    });
});

app.listen(port, () => {
    console.log(`RESTful API demo server running at http://localhost:${port}`);
    console.log('Available endpoints:');
    console.log('GET    /tasks');
    console.log('GET    /tasks/:id');
    console.log('POST   /tasks');
    console.log('PUT    /tasks/:id');
    console.log('PATCH  /tasks/:id');
    console.log('DELETE /tasks/:id');
    console.log('DELETE /tasks (completed only)');
});

// Export for testing
module.exports = app;