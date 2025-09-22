const mysql = require('mysql2/promise');

async function testRiderQuery() {
  const connection = await mysql.createConnection({
    host: '102.130.125.52',
    port: 3306,
    user: 'impulsep_bryan',
    password: '@bo9511221.qwerty',
    database: 'impulsep_moonsun'
  });

  try {
    const riderId = 3;
    
    console.log(`🔍 Testing the exact query for rider ID: ${riderId}`);
    console.log('📋 Query: SELECT * FROM sales_orders WHERE rider_id = ? AND status IN ("confirmed", "shipped")');
    
    // Test the exact query the server is running
    const [orders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = ? AND status IN ('confirmed', 'shipped')
      ORDER BY created_at DESC
    `, [riderId]);
    
    console.log(`📊 Query result: Found ${orders.length} orders`);
    orders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}`);
    });

    // Test individual conditions
    console.log('\n🔍 Testing individual conditions...');
    
    // Test just rider_id = 3
    const [riderOrders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = ?
      ORDER BY created_at DESC
    `, [riderId]);
    
    console.log(`📊 Orders with rider_id = ${riderId}: ${riderOrders.length}`);
    riderOrders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}`);
    });

    // Test just status IN ('confirmed', 'shipped')
    const [statusOrders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE status IN ('confirmed', 'shipped')
      ORDER BY created_at DESC
      LIMIT 10
    `);
    
    console.log(`📊 Orders with status IN ('confirmed', 'shipped'): ${statusOrders.length}`);
    statusOrders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}`);
    });

    // Test with different status values
    console.log('\n🔍 Testing with different status values...');
    
    const [allStatusOrders] = await connection.execute(`
      SELECT DISTINCT status, COUNT(*) as count
      FROM sales_orders 
      WHERE rider_id = ?
      GROUP BY status
    `, [riderId]);
    
    console.log(`📊 Status distribution for rider ${riderId}:`);
    allStatusOrders.forEach(status => {
      console.log(`  - Status: "${status.status}" - Count: ${status.count}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await connection.end();
  }
}

testRiderQuery();
