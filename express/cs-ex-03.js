// Express Case Study 3: Route Parameters and Query Strings
// This case study demonstrates dynamic routing and query handling

const express = require('express');
const app = express();
const port = 3002;

app.use(express.json());

// Sample data
const products = [
    { id: 1, name: 'Laptop', price: 999, category: 'electronics' },
    { id: 2, name: 'Book', price: 20, category: 'education' },
    { id: 3, name: 'Chair', price: 150, category: 'furniture' },
    { id: 4, name: 'Phone', price: 699, category: 'electronics' },
    { id: 5, name: 'Notebook', price: 5, category: 'education' }
];

const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin' },
    { id: 2, name: 'Bob', email: 'bob@example.com', role: 'user' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'user' }
];

// Route with single parameter
app.get('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
});

// Route with multiple parameters
app.get('/users/:userId/products/:productId', (req, res) => {
    const { userId, productId } = req.params;
    const user = users.find(u => u.id === parseInt(userId));
    const product = products.find(p => p.id === parseInt(productId));

    if (!user || !product) {
        return res.status(404).json({ error: 'User or product not found' });
    }

    res.json({
        user: user.name,
        product: product.name,
        recommendation: `${user.name} might like the ${product.name}`
    });
});

// Query string handling
app.get('/products', (req, res) => {
    let filteredProducts = [...products];

    // Filter by category
    if (req.query.category) {
        filteredProducts = filteredProducts.filter(p =>
            p.category.toLowerCase() === req.query.category.toLowerCase()
        );
    }

    // Filter by price range
    if (req.query.minPrice) {
        filteredProducts = filteredProducts.filter(p =>
            p.price >= parseFloat(req.query.minPrice)
        );
    }

    if (req.query.maxPrice) {
        filteredProducts = filteredProducts.filter(p =>
            p.price <= parseFloat(req.query.maxPrice)
        );
    }

    // Sorting
    if (req.query.sort === 'price_asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (req.query.sort === 'price_desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    res.json({
        products: paginatedProducts,
        total: filteredProducts.length,
        page,
        limit,
        filters: {
            category: req.query.category,
            minPrice: req.query.minPrice,
            maxPrice: req.query.maxPrice,
            sort: req.query.sort
        }
    });
});

// Optional parameters
app.get('/search/:query?', (req, res) => {
    const query = req.params.query || '';
    const results = products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );

    res.json({
        query,
        results,
        count: results.length
    });
});

// Regex route matching
app.get('/api/v1/:resource', (req, res) => {
    const { resource } = req.params;

    if (resource === 'products') {
        res.json({ data: products, type: 'products' });
    } else if (resource === 'users') {
        res.json({ data: users, type: 'users' });
    } else {
        res.status(404).json({ error: 'Resource not found' });
    }
});

app.listen(port, () => {
    console.log(`Route parameters demo server running at http://localhost:${port}`);
    console.log('Try:');
    console.log('GET /products/1');
    console.log('GET /products?category=electronics&sort=price_asc');
    console.log('GET /users/1/products/2');
    console.log('GET /search/laptop');
});

// Export for testing
module.exports = app;