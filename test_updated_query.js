const mysql = require('mysql2/promise');

async function testUpdatedQuery() {
  const connection = await mysql.createConnection({
    host: '102.130.125.52',
    port: 3306,
    user: 'impulsep_bryan',
    password: '@bo9511221.qwerty',
    database: 'impulsep_moonsun'
  });

  try {
    const riderId = 3;
    
    console.log(`🔍 Testing the UPDATED query for rider ID: ${riderId}`);
    console.log('📋 Query: SELECT * FROM sales_orders WHERE rider_id = ? AND status IN ("confirmed", "shipped", "delivered")');
    
    // Test the updated query that now includes delivered orders
    const [orders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = ? AND status IN ('confirmed', 'shipped', 'delivered')
      ORDER BY created_at DESC
    `, [riderId]);
    
    console.log(`📊 Updated query result: Found ${orders.length} orders`);
    orders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}, Created: ${order.created_at}`);
    });

    // Test the old query for comparison
    console.log('\n🔍 Testing the OLD query for comparison...');
    const [oldOrders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = ? AND status IN ('confirmed', 'shipped')
      ORDER BY created_at DESC
    `, [riderId]);
    
    console.log(`📊 Old query result: Found ${oldOrders.length} orders`);
    oldOrders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}, Created: ${order.created_at}`);
    });

    console.log('\n✅ Summary:');
    console.log(`- Old query (confirmed + shipped): ${oldOrders.length} orders`);
    console.log(`- Updated query (confirmed + shipped + delivered): ${orders.length} orders`);
    console.log(`- Difference: ${orders.length - oldOrders.length} additional orders (delivered)`);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await connection.end();
  }
}

testUpdatedQuery();
