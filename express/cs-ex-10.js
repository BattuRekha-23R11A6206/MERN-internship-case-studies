// Express Case Study 10: API Documentation and Testing
// This case study demonstrates API documentation with Swagger and automated testing

const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const Joi = require('joi');
const app = express();
const port = 3009;

// Sample data
let books = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925, genre: 'Fiction', available: true },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960, genre: 'Fiction', available: true },
    { id: 3, title: '1984', author: 'George Orwell', year: 1949, genre: 'Dystopian', available: false },
    { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813, genre: 'Romance', available: true }
];

app.use(express.json());

// Swagger configuration
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Book Library API',
            version: '1.0.0',
            description: 'A comprehensive book library management API with full CRUD operations',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
                description: 'Development server',
            },
        ],
        components: {
            schemas: {
                Book: {
                    type: 'object',
                    required: ['title', 'author', 'year'],
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'Unique identifier for the book',
                        },
                        title: {
                            type: 'string',
                            description: 'Title of the book',
                        },
                        author: {
                            type: 'string',
                            description: 'Author of the book',
                        },
                        year: {
                            type: 'integer',
                            description: 'Publication year',
                        },
                        genre: {
                            type: 'string',
                            description: 'Genre of the book',
                        },
                        available: {
                            type: 'boolean',
                            description: 'Availability status',
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false,
                        },
                        error: {
                            type: 'string',
                            description: 'Error message',
                        },
                    },
                },
            },
        },
    },
    apis: [__filename], // Points to this file for JSDoc comments
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Validation schemas
const bookSchema = Joi.object({
    title: Joi.string().min(1).max(200).required(),
    author: Joi.string().min(1).max(100).required(),
    year: Joi.number().integer().min(1000).max(new Date().getFullYear()).required(),
    genre: Joi.string().min(1).max(50),
    available: Joi.boolean()
});

const idSchema = Joi.number().integer().positive().required();

// Middleware for validation
const validateBook = (req, res, next) => {
    const { error } = bookSchema.validate(req.body);
    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details[0].message
        });
    }
    next();
};

const validateId = (req, res, next) => {
    const { error } = idSchema.validate(parseInt(req.params.id));
    if (error) {
        return res.status(400).json({
            success: false,
            error: 'Invalid ID format'
        });
    }
    next();
};

/**
 * @swagger
 * /books:
 *   get:
 *     summary: Get all books
 *     description: Retrieve a list of all books with optional filtering
 *     parameters:
 *       - in: query
 *         name: genre
 *         schema:
 *           type: string
 *         description: Filter books by genre
 *       - in: query
 *         name: available
 *         schema:
 *           type: boolean
 *         description: Filter by availability
 *       - in: query
 *         name: author
 *         schema:
 *           type: string
 *         description: Filter by author name
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Book'
 *                 count:
 *                   type: integer
 */
app.get('/books', (req, res) => {
    let filteredBooks = [...books];

    const { genre, available, author } = req.query;

    if (genre) {
        filteredBooks = filteredBooks.filter(book =>
            book.genre.toLowerCase().includes(genre.toLowerCase())
        );
    }

    if (available !== undefined) {
        const isAvailable = available === 'true';
        filteredBooks = filteredBooks.filter(book => book.available === isAvailable);
    }

    if (author) {
        filteredBooks = filteredBooks.filter(book =>
            book.author.toLowerCase().includes(author.toLowerCase())
        );
    }

    res.json({
        success: true,
        data: filteredBooks,
        count: filteredBooks.length,
        filters: { genre, available, author }
    });
});

/**
 * @swagger
 * /books/{id}:
 *   get:
 *     summary: Get a book by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Book'
 *       404:
 *         description: Book not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
app.get('/books/:id', validateId, (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));

    if (!book) {
        return res.status(404).json({
            success: false,
            error: 'Book not found'
        });
    }

    res.json({
        success: true,
        data: book
    });
});

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Create a new book
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Book created successfully
 */
app.post('/books', validateBook, (req, res) => {
    const newBook = {
        id: Math.max(...books.map(b => b.id)) + 1,
        ...req.body
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        data: newBook,
        message: 'Book created successfully'
    });
});

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: Update a book completely
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       200:
 *         description: Book updated successfully
 */
app.put('/books/:id', validateId, validateBook, (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Book not found'
        });
    }

    books[bookIndex] = {
        id: parseInt(req.params.id),
        ...req.body
    };

    res.json({
        success: true,
        data: books[bookIndex],
        message: 'Book updated successfully'
    });
});

/**
 * @swagger
 * /books/{id}:
 *   patch:
 *     summary: Update a book partially
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               available:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Book updated successfully
 */
app.patch('/books/:id', validateId, (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));

    if (!book) {
        return res.status(404).json({
            success: false,
            error: 'Book not found'
        });
    }

    // Validate partial update
    const allowedFields = ['title', 'author', 'year', 'genre', 'available'];
    const updates = {};

    for (const [key, value] of Object.entries(req.body)) {
        if (!allowedFields.includes(key)) {
            return res.status(400).json({
                success: false,
                error: `Field '${key}' is not allowed for update`
            });
        }
        updates[key] = value;
    }

    // Apply updates
    Object.assign(book, updates);

    res.json({
        success: true,
        data: book,
        message: 'Book updated successfully'
    });
});

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     summary: Delete a book
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Book deleted successfully
 */
app.delete('/books/:id', validateId, (req, res) => {
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));

    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            error: 'Book not found'
        });
    }

    const deletedBook = books.splice(bookIndex, 1)[0];

    res.json({
        success: true,
        data: deletedBook,
        message: 'Book deleted successfully'
    });
});

/**
 * @swagger
 * /books/stats:
 *   get:
 *     summary: Get library statistics
 *     responses:
 *       200:
 *         description: Statistics retrieved successfully
 */
app.get('/books/stats', (req, res) => {
    const stats = {
        totalBooks: books.length,
        availableBooks: books.filter(b => b.available).length,
        genres: {},
        authors: {},
        years: {
            oldest: Math.min(...books.map(b => b.year)),
            newest: Math.max(...books.map(b => b.year))
        }
    };

    // Count genres and authors
    books.forEach(book => {
        stats.genres[book.genre] = (stats.genres[book.genre] || 0) + 1;
        stats.authors[book.author] = (stats.authors[book.author] || 0) + 1;
    });

    res.json({
        success: true,
        data: stats
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Error:', error);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

app.listen(port, () => {
    console.log(`API Documentation demo server running at http://localhost:${port}`);
    console.log('📚 API Documentation: http://localhost:3009/api-docs');
    console.log('🩺 Health Check: http://localhost:3009/health');
    console.log('');
    console.log('Available endpoints:');
    console.log('GET    /books');
    console.log('GET    /books/:id');
    console.log('POST   /books');
    console.log('PUT    /books/:id');
    console.log('PATCH  /books/:id');
    console.log('DELETE /books/:id');
    console.log('GET    /books/stats');
});

// Export for testing
module.exports = app;