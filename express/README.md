# Express.js Case Studies

This directory contains **10 comprehensive Express.js case studies** that demonstrate essential backend development concepts, from basic routing to advanced API design, real-time communication, and production-ready features.

## Prerequisites

- Node.js installed (v14+ recommended)
- Run `npm install` to install all dependencies

## Case Studies Overview

### Case Study 1: Basic Routing (`cs-ex-01.js`)
**Focus**: Express fundamentals and basic routing
- Simple GET routes for static content
- JSON responses for API endpoints
- Server setup and port configuration
- **Learning Points**:
  - Express application setup
  - Route definition syntax
  - Response methods (`send()`, `json()`)
  - Server startup and listening

### Case Study 2: Middleware and Request Processing (`cs-ex-02.js`)
**Focus**: Express middleware patterns
- Request logging middleware
- JSON body parsing
- Custom response headers
- Authentication middleware
- **Learning Points**:
  - Middleware function signature
  - Request/response pipeline
  - `next()` function usage
  - Middleware ordering importance

### Case Study 3: Route Parameters and Query Strings (`cs-ex-03.js`)
**Focus**: Dynamic routing and URL handling
- Route parameters (`:id`)
- Query string parsing
- Optional parameters
- Regex route matching
- Filtering, sorting, and pagination
- **Learning Points**:
  - `req.params` vs `req.query`
  - Route parameter validation
  - URL encoding/decoding
  - Complex query handling

### Case Study 4: RESTful API Design (`cs-ex-04.js`)
**Focus**: RESTful conventions and HTTP methods
- Complete CRUD operations
- HTTP status codes
- Resource-based routing
- Request/response consistency
- **Learning Points**:
  - RESTful resource naming
  - HTTP method semantics
  - Status code best practices
  - API response standardization

### Case Study 5: Error Handling and Validation (`cs-ex-05.js`)
**Focus**: Robust error handling patterns
- Custom error classes
- Async error handling
- Input validation
- Centralized error middleware
- **Learning Points**:
  - Error-first callback patterns
  - Custom error types
  - Validation middleware
  - Error response formatting

### Case Study 6: Authentication and Authorization (`cs-ex-06.js`)
**Focus**: User authentication and access control
- JWT token-based authentication
- Password hashing with bcrypt
- Role-based authorization
- Protected routes
- **Learning Points**:
  - JWT token generation/verification
  - Password security
  - Middleware-based authorization
  - Session management

### Case Study 7: File Upload and Static File Serving (`cs-ex-07.js`)
**Focus**: File handling and static assets
- File upload with multer
- Static file serving
- File type validation
- Upload progress and error handling
- **Learning Points**:
  - Multipart form data handling
  - File storage strategies
  - Static middleware usage
  - File system operations

### Case Study 8: API Rate Limiting and Caching (`cs-ex-08.js`)
**Focus**: Performance optimization and security
- Rate limiting with express-rate-limit
- Response caching with node-cache
- Cache invalidation strategies
- Performance monitoring
- **Learning Points**:
  - Rate limiting algorithms
  - Cache TTL management
  - Cache key strategies
  - Performance metrics

### Case Study 9: WebSockets and Real-time Communication (`cs-ex-09.js`)
**Focus**: Real-time bidirectional communication
- Socket.IO integration
- Room-based messaging
- User presence tracking
- Real-time chat application
- **Learning Points**:
  - WebSocket protocol
  - Socket.IO event handling
  - Room management
  - Real-time state synchronization

### Case Study 10: API Documentation and Testing (`cs-ex-10.js`)
**Focus**: Professional API development
- Swagger/OpenAPI documentation
- Input validation with Joi
- Comprehensive error handling
- API health checks
- **Learning Points**:
  - API documentation standards
  - Schema validation
  - OpenAPI specification
  - API testing strategies

## Running the Case Studies

### Install Dependencies
```bash
npm install
```

### Run Individual Case Studies
```bash
# Basic routing
npm run case1

# Middleware
npm run case2

# Route parameters
npm run case3

# RESTful API
npm run case4

# Error handling
npm run case5

# Authentication
npm run case6

# File uploads
npm run case7

# Rate limiting & caching
npm run case8

# WebSockets
npm run case9

# API documentation
npm run case10
```

### Run All Case Studies Sequentially
```bash
npm run test-all
```

## Server Ports

Each case study runs on a different port to avoid conflicts:
- Case 1: `http://localhost:3000`
- Case 2: `http://localhost:3001`
- Case 3: `http://localhost:3002`
- Case 4: `http://localhost:3003`
- Case 5: `http://localhost:3004`
- Case 6: `http://localhost:3005`
- Case 7: `http://localhost:3006`
- Case 8: `http://localhost:3007`
- Case 9: `http://localhost:3008`
- Case 10: `http://localhost:3009`

## Testing the APIs

### Using cURL Examples

**Case 4 (RESTful API):**
```bash
# Get all tasks
curl http://localhost:3003/tasks

# Create a task
curl -X POST http://localhost:3003/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Express", "completed": false}'

# Update a task
curl -X PUT http://localhost:3003/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Master Express", "completed": true}'
```

**Case 6 (Authentication):**
```bash
# Login
curl -X POST http://localhost:3005/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password"}'

# Access protected route (use token from login response)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3005/profile
```

**Case 10 (API Documentation):**
```bash
# View Swagger documentation
open http://localhost:3009/api-docs

# Health check
curl http://localhost:3009/health
```

## Key Concepts Covered

### HTTP Fundamentals
- Request/response cycle
- HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Status codes and headers
- Content types and parsing

### Express Core Features
- Application and router setup
- Middleware architecture
- Route handling and parameters
- Static file serving
- Error handling

### Security & Performance
- Authentication and authorization
- Rate limiting
- Input validation and sanitization
- Caching strategies

### Real-time Features
- WebSocket communication
- Socket.IO integration
- Room-based messaging
- Live user tracking

### Production Readiness
- API documentation
- Error handling and logging
- Health checks
- Scalability considerations

## Learning Path

Start with the basics and progress through advanced topics:

1. **Beginner**: Cases 1-3 (Routing, Middleware, Parameters)
2. **Intermediate**: Cases 4-6 (REST APIs, Error Handling, Auth)
3. **Advanced**: Cases 7-10 (Files, Performance, Real-time, Documentation)

## Troubleshooting

- **Port conflicts**: Each case study uses a different port
- **Dependencies**: Run `npm install` first
- **Node version**: Ensure Node.js v14+ is installed
- **File uploads**: Case 7 creates an `uploads/` directory automatically
- **WebSockets**: Case 9 requires a browser to test the chat interface

## Next Steps

After completing these case studies, you'll be ready to:
- Build production Express applications
- Implement authentication systems
- Handle file uploads and static assets
- Add real-time features
- Document and test APIs
- Deploy Express apps to production

Each case study builds upon the previous ones, creating a comprehensive understanding of Express.js development! 🚀