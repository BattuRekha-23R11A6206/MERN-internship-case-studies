// Express Case Study 5: Error Handling and Validation
// This case study demonstrates comprehensive error handling patterns

const express = require('express');
const app = express();
const port = 3004;

app.use(express.json());

// Custom error class
class ValidationError extends Error {
    constructor(message, field) {
        super(message);
        this.name = 'ValidationError';
        this.field = field;
        this.statusCode = 400;
    }
}

class NotFoundError extends Error {
    constructor(resource) {
        super(`${resource} not found`);
        this.name = 'NotFoundError';
        this.resource = resource;
        this.statusCode = 404;
    }
}

// Sample data
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com', age: 25 },
    { id: 2, name: 'Bob', email: 'bob@example.com', age: 30 }
];

// Validation middleware
const validateUserData = (req, res, next) => {
    const { name, email, age } = req.body;

    try {
        if (!name || typeof name !== 'string' || name.trim().length < 2) {
            throw new ValidationError('Name must be at least 2 characters long', 'name');
        }

        if (!email || !email.includes('@')) {
            throw new ValidationError('Valid email is required', 'email');
        }

        if (age !== undefined && (typeof age !== 'number' || age < 0 || age > 150)) {
            throw new ValidationError('Age must be a number between 0 and 150', 'age');
        }

        // Check for duplicate email
        const existingUser = users.find(u => u.email === email && u.id !== req.params.id);
        if (existingUser) {
            throw new ValidationError('Email already exists', 'email');
        }

        next();
    } catch (error) {
        next(error);
    }
};

// Async error handling wrapper
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// Routes with error handling
app.get('/users', asyncHandler(async (req, res) => {
    // Simulate async operation that might fail
    await new Promise(resolve => setTimeout(resolve, 100));

    if (req.query.fail === 'true') {
        throw new Error('Simulated database error');
    }

    res.json({
        success: true,
        data: users,
        count: users.length
    });
}));

app.get('/users/:id', (req, res, next) => {
    const userId = parseInt(req.params.id);

    if (isNaN(userId)) {
        return next(new ValidationError('Invalid user ID format', 'id'));
    }

    const user = users.find(u => u.id === userId);

    if (!user) {
        return next(new NotFoundError('User'));
    }

    res.json({
        success: true,
        data: user
    });
});

app.post('/users', validateUserData, (req, res) => {
    const { name, email, age } = req.body;

    const newUser = {
        id: Math.max(...users.map(u => u.id)) + 1,
        name: name.trim(),
        email: email.toLowerCase(),
        age: age || null
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        data: newUser,
        message: 'User created successfully'
    });
});

app.put('/users/:id', validateUserData, (req, res, next) => {
    const userId = parseInt(req.params.id);
    const { name, email, age } = req.body;

    if (isNaN(userId)) {
        return next(new ValidationError('Invalid user ID format', 'id'));
    }

    const user = users.find(u => u.id === userId);

    if (!user) {
        return next(new NotFoundError('User'));
    }

    user.name = name.trim();
    user.email = email.toLowerCase();
    user.age = age || user.age;

    res.json({
        success: true,
        data: user,
        message: 'User updated successfully'
    });
});

// Route that intentionally throws different types of errors
app.get('/error-demo/:type', (req, res, next) => {
    const { type } = req.params;

    switch (type) {
        case 'validation':
            throw new ValidationError('This is a validation error', 'demoField');
        case 'notfound':
            throw new NotFoundError('Demo Resource');
        case 'generic':
            throw new Error('This is a generic error');
        case 'async':
            setTimeout(() => {
                throw new Error('Async error occurred');
            }, 100);
            break;
        default:
            throw new Error('Unknown error type');
    }
});

// Centralized error handling middleware
app.use((error, req, res, next) => {
    console.error('Error occurred:', error);

    // Default error response
    let statusCode = 500;
    let message = 'Internal server error';
    let field = null;

    // Handle custom errors
    if (error instanceof ValidationError) {
        statusCode = error.statusCode;
        message = error.message;
        field = error.field;
    } else if (error instanceof NotFoundError) {
        statusCode = error.statusCode;
        message = error.message;
    } else if (error.name === 'SyntaxError' && error.message.includes('JSON')) {
        statusCode = 400;
        message = 'Invalid JSON in request body';
    }

    res.status(statusCode).json({
        success: false,
        error: {
            message,
            field,
            type: error.name,
            ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: {
            message: 'Route not found',
            path: req.path,
            method: req.method
        }
    });
});

app.listen(port, () => {
    console.log(`Error handling demo server running at http://localhost:${port}`);
    console.log('Try these endpoints:');
    console.log('GET /users');
    console.log('GET /users/1');
    console.log('POST /users (with invalid data)');
    console.log('GET /error-demo/validation');
    console.log('GET /error-demo/notfound');
});

// Export for testing
module.exports = app;