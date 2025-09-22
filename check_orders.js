const mysql = require('mysql2/promise');

async function checkOrders() {
  const connection = await mysql.createConnection({
    host: '102.130.125.52',
    port: 3306,
    user: 'impulsep_bryan',
    password: '@bo9511221.qwerty',
    database: 'impulsep_moonsun'
  });

  try {
    console.log('🔍 Checking all orders in the database...');
    
    // Check all orders
    const [allOrders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      ORDER BY created_at DESC 
      LIMIT 20
    `);
    
    console.log(`📊 Found ${allOrders.length} orders in total`);
    console.log('📋 All orders:');
    allOrders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}, Client ID: ${order.client_id}, Created: ${order.created_at}`);
    });

    // Check orders for rider ID 3
    console.log('\n🔍 Checking orders specifically for rider ID 3...');
    const [rider3Orders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = 3
      ORDER BY created_at DESC
    `);
    
    console.log(`📊 Found ${rider3Orders.length} orders for rider ID 3`);
    console.log('📋 Orders for rider 3:');
    rider3Orders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}, Client ID: ${order.client_id}, Created: ${order.created_at}`);
    });

    // Check orders with confirmed or shipped status
    console.log('\n🔍 Checking orders with confirmed or shipped status...');
    const [statusOrders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE status IN ('confirmed', 'shipped')
      ORDER BY created_at DESC
    `);
    
    console.log(`📊 Found ${statusOrders.length} orders with confirmed or shipped status`);
    console.log('📋 Orders with confirmed/shipped status:');
    statusOrders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}, Client ID: ${order.client_id}, Created: ${order.created_at}`);
    });

    // Check orders for rider 3 with confirmed or shipped status
    console.log('\n🔍 Checking orders for rider 3 with confirmed or shipped status...');
    const [rider3StatusOrders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = 3 AND status IN ('confirmed', 'shipped')
      ORDER BY created_at DESC
    `);
    
    console.log(`📊 Found ${rider3StatusOrders.length} orders for rider 3 with confirmed or shipped status`);
    console.log('📋 Orders for rider 3 with confirmed/shipped status:');
    rider3StatusOrders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}, Client ID: ${order.client_id}, Created: ${order.created_at}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await connection.end();
  }
}

checkOrders();
