# MongoDB Case Studies

This directory contains 3 comprehensive MongoDB case studies that demonstrate essential database operations, design patterns, and advanced querying techniques.

## Prerequisites

- MongoDB installed and running on `localhost:27017`
- Node.js installed
- Run `npm install` to install dependencies

## Case Studies Overview

### Case Study 1: Basic CRUD Operations (`cs-ex-01.js`)
**Focus**: Fundamental database operations
- **Create**: Inserting single and multiple documents
- **Read**: Finding documents with various query conditions
- **Update**: Modifying existing documents
- **Delete**: Removing documents from collections
- **Learning Points**:
  - Basic MongoDB connection handling
  - Document insertion patterns
  - Query syntax and filtering
  - Update operators
  - Safe disconnection practices

### Case Study 2: Schema Design and Data Modeling (`cs-ex-02.js`)
**Focus**: MongoDB schema design patterns
- **Embedded Documents**: Storing related data within documents
- **References**: Linking documents across collections
- **Bucket Pattern**: Grouping time-series data
- **Learning Points**:
  - When to embed vs. reference data
  - Schema design for different use cases
  - Data relationships in NoSQL
  - Performance considerations
  - Query patterns for different schemas

### Case Study 3: Aggregation and Advanced Queries (`cs-ex-03.js`)
**Focus**: Advanced querying and data analysis
- **Aggregation Pipelines**: Complex data transformations
- **Grouping and Statistics**: Sales analytics by category/region
- **Date-based Queries**: Time-series data analysis
- **Indexing**: Performance optimization
- **Learning Points**:
  - Building aggregation pipelines
  - Statistical operations ($sum, $avg, etc.)
  - Date manipulation in queries
  - Index creation and usage
  - Query performance analysis

## Running the Case Studies

### Install Dependencies
```bash
npm install
```

### Run Individual Case Studies
```bash
# Case Study 1: CRUD Operations
npm run case1

# Case Study 2: Schema Design
npm run case2

# Case Study 3: Aggregation
npm run case3
```

### Run All Case Studies
```bash
npm run test-all
```

## Expected Output

Each case study will:
1. Connect to MongoDB
2. Create sample data
3. Demonstrate specific concepts
4. Show query results
5. Clean up and disconnect

## Database Used

- **Case 1**: `caseStudyDB` with `users` collection
- **Case 2**: `ecommerceDB` with `users`, `orders`, `products`, `logs` collections
- **Case 3**: `analyticsDB` with `sales` collection

## Learning Objectives

By completing these case studies, you'll understand:
- MongoDB connection management
- Document-based data modeling
- CRUD operations in Node.js
- Aggregation framework usage
- Query optimization techniques
- Schema design patterns
- Performance considerations

## Troubleshooting

- Ensure MongoDB is running: `mongod` or MongoDB service
- Check connection string if using different host/port
- Verify Node.js version compatibility
- Check MongoDB driver version in package.json