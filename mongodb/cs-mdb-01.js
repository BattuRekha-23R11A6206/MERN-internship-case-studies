// MongoDB Case Study 1: Basic CRUD Operations
// This case study demonstrates fundamental MongoDB operations

// Connect to MongoDB
const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function runCRUDOperations() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const database = client.db('caseStudyDB');
    const collection = database.collection('users');

    // CREATE: Insert documents
    const users = [
      { name: 'Alice Johnson', email: 'alice@example.com', age: 28, role: 'developer' },
      { name: 'Bob Smith', email: 'bob@example.com', age: 35, role: 'manager' },
      { name: 'Charlie Brown', email: 'charlie@example.com', age: 42, role: 'analyst' }
    ];

    const insertResult = await collection.insertMany(users);
    console.log('Inserted documents:', insertResult.insertedCount);

    // READ: Find documents
    const allUsers = await collection.find({}).toArray();
    console.log('All users:', allUsers.length);

    const developers = await collection.find({ role: 'developer' }).toArray();
    console.log('Developers:', developers);

    // UPDATE: Update documents
    const updateResult = await collection.updateOne(
      { name: 'Alice Johnson' },
      { $set: { age: 29, lastUpdated: new Date() } }
    );
    console.log('Updated documents:', updateResult.modifiedCount);

    // DELETE: Remove documents
    const deleteResult = await collection.deleteOne({ name: 'Charlie Brown' });
    console.log('Deleted documents:', deleteResult.deletedCount);

    // Final count
    const finalCount = await collection.countDocuments();
    console.log('Final user count:', finalCount);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('Disconnected from MongoDB');
  }
}

// Export for testing
module.exports = { runCRUDOperations };

// Run if called directly
if (require.main === module) {
  runCRUDOperations();
}