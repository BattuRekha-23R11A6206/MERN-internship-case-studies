// MongoDB Case Study 3: Aggregation and Advanced Queries
// This case study demonstrates MongoDB aggregation pipelines and advanced queries

const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function demonstrateAggregation() {
  try {
    await client.connect();
    console.log('Connected to MongoDB for aggregation demo');

    const database = client.db('analyticsDB');
    const sales = database.collection('sales');

    // Insert sample sales data
    const salesData = [
      { _id: 1, product: 'Laptop', category: 'Electronics', price: 1200, quantity: 2, date: new Date('2024-01-15'), region: 'North', customerId: 101 },
      { _id: 2, product: 'Mouse', category: 'Electronics', price: 25, quantity: 5, date: new Date('2024-01-16'), region: 'South', customerId: 102 },
      { _id: 3, product: 'Book', category: 'Education', price: 15, quantity: 10, date: new Date('2024-01-16'), region: 'North', customerId: 101 },
      { _id: 4, product: 'Tablet', category: 'Electronics', price: 300, quantity: 3, date: new Date('2024-01-17'), region: 'East', customerId: 103 },
      { _id: 5, product: 'Chair', category: 'Furniture', price: 150, quantity: 1, date: new Date('2024-01-17'), region: 'West', customerId: 104 },
      { _id: 6, product: 'Laptop', category: 'Electronics', price: 1200, quantity: 1, date: new Date('2024-01-18'), region: 'North', customerId: 105 },
      { _id: 7, product: 'Notebook', category: 'Education', price: 5, quantity: 20, date: new Date('2024-01-18'), region: 'South', customerId: 102 },
      { _id: 8, product: 'Monitor', category: 'Electronics', price: 200, quantity: 2, date: new Date('2024-01-19'), region: 'East', customerId: 103 }
    ];

    await sales.insertMany(salesData);
    console.log('Sales data inserted');

    // AGGREGATION PIPELINE 1: Total sales by category
    console.log('\n--- Total Sales by Category ---');
    const salesByCategory = await sales.aggregate([
      {
        $group: {
          _id: '$category',
          totalSales: { $sum: { $multiply: ['$price', '$quantity'] } },
          totalQuantity: { $sum: '$quantity' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { totalSales: -1 }
      }
    ]).toArray();

    salesByCategory.forEach(cat => {
      console.log(`${cat._id}: $${cat.totalSales} (${cat.totalQuantity} items, ${cat.count} transactions)`);
    });

    // AGGREGATION PIPELINE 2: Sales by region and date
    console.log('\n--- Sales by Region and Date ---');
    const salesByRegionDate = await sales.aggregate([
      {
        $group: {
          _id: {
            region: '$region',
            date: {
              $dateToString: { format: '%Y-%m-%d', date: '$date' }
            }
          },
          totalSales: { $sum: { $multiply: ['$price', '$quantity'] } },
          products: { $addToSet: '$product' }
        }
      },
      {
        $sort: { '_id.date': 1, '_id.region': 1 }
      }
    ]).toArray();

    salesByRegionDate.forEach(item => {
      console.log(`${item._id.region} on ${item._id.date}: $${item.totalSales} (${item.products.length} products)`);
    });

    // AGGREGATION PIPELINE 3: Top customers by total spent
    console.log('\n--- Top Customers by Total Spent ---');
    const topCustomers = await sales.aggregate([
      {
        $group: {
          _id: '$customerId',
          totalSpent: { $sum: { $multiply: ['$price', '$quantity'] } },
          purchaseCount: { $sum: 1 },
          categories: { $addToSet: '$category' }
        }
      },
      {
        $match: { totalSpent: { $gt: 500 } }
      },
      {
        $sort: { totalSpent: -1 }
      },
      {
        $limit: 3
      }
    ]).toArray();

    topCustomers.forEach(customer => {
      console.log(`Customer ${customer._id}: $${customer.totalSpent} (${customer.purchaseCount} purchases, categories: ${customer.categories.join(', ')})`);
    });

    // ADVANCED QUERY: Complex filtering with regex and date ranges
    console.log('\n--- Advanced Query: Electronics in January ---');
    const januaryElectronics = await sales.find({
      category: 'Electronics',
      date: {
        $gte: new Date('2024-01-01'),
        $lt: new Date('2024-02-01')
      },
      product: { $regex: /Laptop|Tablet|Monitor/, $options: 'i' }
    }).toArray();

    januaryElectronics.forEach(sale => {
      console.log(`${sale.product}: ${sale.quantity} units at $${sale.price} each in ${sale.region}`);
    });

    // INDEX DEMONSTRATION: Create and use index
    console.log('\n--- Index Performance ---');
    await sales.createIndex({ category: 1, date: -1 });
    console.log('Index created on category and date');

    // Query with index
    const indexedQuery = await sales.find({
      category: 'Electronics',
      date: { $gte: new Date('2024-01-15') }
    }).explain('executionStats');

    console.log('Query execution time:', indexedQuery.executionStats.executionTimeMillis, 'ms');
    console.log('Documents examined:', indexedQuery.executionStats.totalDocsExamined);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('Disconnected from MongoDB');
  }
}

// Export for testing
module.exports = { demonstrateAggregation };

// Run if called directly
if (require.main === module) {
  demonstrateAggregation();
}