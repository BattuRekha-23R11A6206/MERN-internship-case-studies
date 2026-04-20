// Express Case Study 2: Middleware and Request Processing
// This case study demonstrates Express middleware usage

const express = require('express');
const app = express();
const port = 3001;

// Middleware to log requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to add custom headers
app.use((req, res, next) => {
    res.setHeader('X-Powered-By', 'Express-Case-Study');
    next();
});

// Route-specific middleware
const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authentication required' });
    }
    // In a real app, you'd verify the token here
    req.user = { id: 1, name: 'John Doe' };
    next();
};

// Public routes
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the API',
        timestamp: new Date().toISOString(),
        poweredBy: req.headers['x-powered-by']
    });
});

// Protected routes
app.get('/profile', requireAuth, (req, res) => {
    res.json({
        user: req.user,
        message: 'This is a protected route'
    });
});

// POST route with body parsing
app.post('/echo', (req, res) => {
    res.json({
        received: req.body,
        method: req.method,
        headers: {
            'content-type': req.headers['content-type'],
            'user-agent': req.headers['user-agent']
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(port, () => {
    console.log(`Middleware demo server running at http://localhost:${port}`);
    console.log('Try:');
    console.log('GET /');
    console.log('GET /profile (needs auth)');
    console.log('POST /echo with JSON body');
});

// Export for testing
module.exports = app;
