// Express Case Study 6: Authentication and Authorization
// This case study demonstrates JWT authentication and role-based access control

const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const app = express();
const port = 3005;

// In-memory data stores (in production, use a database)
const users = [
    {
        id: 1,
        username: 'admin',
        email: 'admin@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // 'password'
        role: 'admin'
    },
    {
        id: 2,
        username: 'user',
        email: 'user@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // 'password'
        role: 'user'
    }
];

const posts = [
    { id: 1, title: 'Public Post', content: 'This is visible to everyone', authorId: 1, isPublic: true },
    { id: 2, title: 'Private Post', content: 'This requires authentication', authorId: 1, isPublic: false },
    { id: 3, title: 'User Post', content: 'Posted by regular user', authorId: 2, isPublic: false }
];

app.use(express.json());

// JWT secret (in production, use environment variable)
const JWT_SECRET = 'your-secret-key';

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// Middleware for role-based authorization
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Authentication required' });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Insufficient permissions' });
        }

        next();
    };
};

// Public routes
app.get('/public', (req, res) => {
    res.json({
        message: 'This is a public endpoint',
        timestamp: new Date().toISOString()
    });
});

// Authentication routes
app.post('/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password required' });
        }

        const user = users.find(u => u.username === username);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/auth/register', async (req, res) => {
    try {
        const { username, email, password, role = 'user' } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Username, email, and password required' });
        }

        if (users.find(u => u.username === username || u.email === email)) {
            return res.status(409).json({ error: 'Username or email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: Math.max(...users.map(u => u.id)) + 1,
            username,
            email,
            password: hashedPassword,
            role: role === 'admin' ? 'admin' : 'user'
        };

        users.push(newUser);

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Protected routes
app.get('/profile', authenticateToken, (req, res) => {
    res.json({
        message: 'Welcome to your profile',
        user: req.user
    });
});

// Admin-only routes
app.get('/admin/users', authenticateToken, authorizeRoles('admin'), (req, res) => {
    res.json({
        message: 'Admin access granted',
        users: users.map(u => ({ ...u, password: undefined }))
    });
});

// Content routes with different access levels
app.get('/posts', (req, res) => {
    const publicPosts = posts.filter(post => post.isPublic);
    res.json({
        posts: publicPosts,
        count: publicPosts.length
    });
});

app.get('/posts/all', authenticateToken, (req, res) => {
    res.json({
        posts,
        count: posts.length,
        user: req.user.username
    });
});

app.get('/posts/my', authenticateToken, (req, res) => {
    const userPosts = posts.filter(post => post.authorId === req.user.id);
    res.json({
        posts: userPosts,
        count: userPosts.length
    });
});

app.post('/posts', authenticateToken, (req, res) => {
    const { title, content, isPublic = false } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content required' });
    }

    const newPost = {
        id: Math.max(...posts.map(p => p.id)) + 1,
        title,
        content,
        authorId: req.user.id,
        isPublic
    };

    posts.push(newPost);

    res.status(201).json({
        message: 'Post created successfully',
        post: newPost
    });
});

// Token verification endpoint
app.get('/auth/verify', authenticateToken, (req, res) => {
    res.json({
        valid: true,
        user: req.user,
        expiresAt: new Date(req.user.exp * 1000).toISOString()
    });
});

app.listen(port, () => {
    console.log(`Authentication demo server running at http://localhost:${port}`);
    console.log('Test accounts:');
    console.log('Admin: admin / password');
    console.log('User: user / password');
    console.log('');
    console.log('Try:');
    console.log('POST /auth/login');
    console.log('GET /profile (with token)');
    console.log('GET /admin/users (admin only)');
});

// Export for testing
module.exports = app;