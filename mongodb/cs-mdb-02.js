// MongoDB Case Study 2: Schema Design and Data Modeling
// This case study demonstrates MongoDB schema design patterns

const { MongoClient, ObjectId } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function demonstrateSchemaDesign() {
  try {
    await client.connect();
    console.log('Connected to MongoDB for schema design demo');

    const database = client.db('ecommerceDB');

    // 1. EMBEDDED DOCUMENT PATTERN - User with embedded address
    const users = database.collection('users');
    const userWithEmbeddedAddress = {
      _id: new ObjectId(),
      name: 'John Doe',
      email: 'john@example.com',
      addresses: [
        {
          type: 'home',
          street: '123 Main St',
          city: 'New York',
          zipCode: '10001',
          isDefault: true
        },
        {
          type: 'work',
          street: '456 Office Blvd',
          city: 'New York',
          zipCode: '10002',
          isDefault: false
        }
      ],
      createdAt: new Date()
    };

    await users.insertOne(userWithEmbeddedAddress);
    console.log('User with embedded addresses inserted');

    // 2. REFERENCE PATTERN - Orders referencing users and products
    const orders = database.collection('orders');
    const products = database.collection('products');

    // Insert products
    const productDocs = [
      { _id: new ObjectId(), name: 'Laptop', price: 999.99, category: 'electronics' },
      { _id: new ObjectId(), name: 'Mouse', price: 29.99, category: 'electronics' },
      { _id: new ObjectId(), name: 'Keyboard', price: 79.99, category: 'electronics' }
    ];

    await products.insertMany(productDocs);
    console.log('Products inserted');

    // Create order with references
    const order = {
      _id: new ObjectId(),
      userId: userWithEmbeddedAddress._id,
      items: [
        { productId: productDocs[0]._id, quantity: 1, price: 999.99 },
        { productId: productDocs[1]._id, quantity: 2, price: 29.99 }
      ],
      totalAmount: 999.99 + (29.99 * 2),
      status: 'pending',
      orderDate: new Date()
    };

    await orders.insertOne(order);
    console.log('Order with references inserted');

    // 3. BUCKET PATTERN - Time-series data (logs)
    const logs = database.collection('logs');
    const logBucket = {
      _id: new ObjectId(),
      userId: userWithEmbeddedAddress._id,
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      logs: [
        { timestamp: new Date(), action: 'login', ip: '192.168.1.1' },
        { timestamp: new Date(), action: 'view_product', productId: productDocs[0]._id },
        { timestamp: new Date(), action: 'add_to_cart', productId: productDocs[0]._id }
      ]
    };

    await logs.insertOne(logBucket);
    console.log('Log bucket inserted');

    // Query examples
    console.log('\n--- Query Examples ---');

    // Find user with addresses
    const user = await users.findOne({ email: 'john@example.com' });
    console.log('User addresses count:', user.addresses.length);

    // Find order with populated references
    const userOrder = await orders.findOne({ userId: userWithEmbeddedAddress._id });
    console.log('Order items count:', userOrder.items.length);

    // Find logs for user
    const userLogs = await logs.findOne({ userId: userWithEmbeddedAddress._id });
    console.log('User log entries:', userLogs.logs.length);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('Disconnected from MongoDB');
  }
}

// Export for testing
module.exports = { demonstrateSchemaDesign };

// Run if called directly
if (require.main === module) {
  demonstrateSchemaDesign();
}