// Express Case Study 8: API Rate Limiting and Caching
// This case study demonstrates rate limiting, caching, and performance optimization

const express = require('express');
const rateLimit = require('express-rate-limit');
const NodeCache = require('node-cache');
const app = express();
const port = 3007;

// Initialize cache (TTL: 5 minutes)
const cache = new NodeCache({ stdTTL: 300, checkperiod: 60 });

// Sample data that would typically come from a database
const products = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: Math.floor(Math.random() * 1000) + 10,
    category: ['electronics', 'books', 'clothing', 'home'][Math.floor(Math.random() * 4)],
    inStock: Math.random() > 0.2,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000)
}));

app.use(express.json());

// Rate limiting configurations
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
        error: 'Too many requests from this IP, please try again later.',
        retryAfter: '15 minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

const strictLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 10, // limit each IP to 10 requests per minute
    message: {
        error: 'Too many requests, please slow down.',
        retryAfter: '1 minute'
    }
});

const authLimiter = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 5, // limit each IP to 5 auth attempts per windowMs
    message: {
        error: 'Too many authentication attempts, please try again later.',
        retryAfter: '5 minutes'
    }
});

// Apply general rate limiting to all routes
app.use(generalLimiter);

// Cache middleware
const cacheMiddleware = (duration = 300) => {
    return (req, res, next) => {
        const key = `__express__${req.originalUrl || req.url}`;
        const cachedResponse = cache.get(key);

        if (cachedResponse) {
            console.log('Serving from cache:', key);
            return res.json({
                ...cachedResponse,
                cached: true,
                cacheAge: Date.now() - cachedResponse.timestamp
            });
        }

        // Override res.json to cache the response
        const originalJson = res.json;
        res.json = function(data) {
            cache.set(key, { ...data, timestamp: Date.now() }, duration);
            console.log('Caching response:', key);
            return originalJson.call(this, { ...data, cached: false });
        };

        next();
    };
};

// Routes
app.get('/', (req, res) => {
    res.json({
        message: 'API with Rate Limiting and Caching',
        endpoints: {
            'GET /products': 'Get all products (cached)',
            'GET /products/:id': 'Get product by ID (cached)',
            'GET /products/search?q=term': 'Search products (not cached)',
            'POST /products': 'Create product (strict rate limit)',
            'GET /cache/stats': 'Cache statistics',
            'POST /cache/clear': 'Clear cache',
            'GET /rate-limit/status': 'Rate limit status'
        },
        rateLimits: {
            general: '100 requests per 15 minutes',
            strict: '10 requests per minute',
            auth: '5 attempts per 5 minutes'
        }
    });
});

// Cached routes
app.get('/products', cacheMiddleware(600), (req, res) => {
    // Simulate slow database query
    setTimeout(() => {
        const { page = 1, limit = 10, category } = req.query;

        let filteredProducts = products;

        if (category) {
            filteredProducts = products.filter(p => p.category === category);
        }

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

        res.json({
            success: true,
            data: paginatedProducts,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: filteredProducts.length,
                pages: Math.ceil(filteredProducts.length / limit)
            },
            filters: { category }
        });
    }, 100); // Simulate 100ms database delay
});

app.get('/products/:id', cacheMiddleware(), (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({
            success: false,
            error: 'Product not found'
        });
    }

    // Simulate database delay
    setTimeout(() => {
        res.json({
            success: true,
            data: product
        });
    }, 50);
});

// Non-cached search (real-time results)
app.get('/products/search', (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({
            success: false,
            error: 'Search query parameter "q" is required'
        });
    }

    // Simulate search delay
    setTimeout(() => {
        const results = products.filter(p =>
            p.name.toLowerCase().includes(q.toLowerCase()) ||
            p.category.toLowerCase().includes(q.toLowerCase())
        );

        res.json({
            success: true,
            query: q,
            data: results,
            count: results.length
        });
    }, 200);
});

// Strict rate limiting for write operations
app.post('/products', strictLimiter, (req, res) => {
    const { name, price, category } = req.body;

    if (!name || !price || !category) {
        return res.status(400).json({
            success: false,
            error: 'Name, price, and category are required'
        });
    }

    const newProduct = {
        id: Math.max(...products.map(p => p.id)) + 1,
        name,
        price: parseFloat(price),
        category,
        inStock: true,
        createdAt: new Date()
    };

    products.push(newProduct);

    // Clear related caches
    cache.del('__express__/products');
    cache.del('__express__/products?page=1&limit=10');

    res.status(201).json({
        success: true,
        data: newProduct,
        message: 'Product created successfully'
    });
});

// Cache management routes
app.get('/cache/stats', (req, res) => {
    const stats = cache.getStats();
    const keys = cache.keys();

    res.json({
        success: true,
        cache: {
            keysCount: keys.length,
            hits: stats.hits,
            misses: stats.misses,
            hitRate: stats.hits / (stats.hits + stats.misses) * 100,
            entries: keys.map(key => ({
                key,
                ttl: cache.getTtl(key)
            }))
        }
    });
});

app.post('/cache/clear', (req, res) => {
    const cleared = cache.flushAll();

    res.json({
        success: true,
        message: 'Cache cleared successfully',
        entriesCleared: cleared
    });
});

// Rate limit status
app.get('/rate-limit/status', (req, res) => {
    // This is a simplified status - in production you'd track this per IP
    res.json({
        success: true,
        rateLimits: {
            general: '100 requests per 15 minutes',
            strict: '10 requests per minute',
            auth: '5 attempts per 5 minutes'
        },
        note: 'Rate limit status is tracked per IP address'
    });
});

// Simulate authentication endpoint with strict limiting
app.post('/auth/login', authLimiter, (req, res) => {
    const { username, password } = req.body;

    // Simulate authentication
    if (username === 'demo' && password === 'password') {
        res.json({
            success: true,
            message: 'Login successful',
            token: 'demo-token-' + Date.now()
        });
    } else {
        res.status(401).json({
            success: false,
            error: 'Invalid credentials'
        });
    }
});

// Error handling
app.use((error, req, res, next) => {
    console.error('Error:', error);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

app.listen(port, () => {
    console.log(`Rate limiting and caching demo server running at http://localhost:${port}`);
    console.log('Features:');
    console.log('- Rate limiting on different endpoints');
    console.log('- Response caching with TTL');
    console.log('- Cache statistics and management');
    console.log('- Performance optimization demos');
});

// Export for testing
module.exports = app;