const mysql = require('mysql2/promise');

async function checkRider3Confirmed() {
  const connection = await mysql.createConnection({
    host: '102.130.125.52',
    port: 3306,
    user: 'impulsep_bryan',
    password: '@bo9511221.qwerty',
    database: 'impulsep_moonsun'
  });

  try {
    console.log('🔍 Checking ALL orders for rider 3...');
    
    // Get all orders for rider 3
    const [allRider3Orders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = 3
      ORDER BY created_at DESC
    `);
    
    console.log(`📊 Total orders for rider 3: ${allRider3Orders.length}`);
    allRider3Orders.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Created: ${order.created_at}`);
    });

    // Check specifically for confirmed orders for rider 3
    console.log('\n🔍 Checking for confirmed orders for rider 3...');
    const [confirmedRider3Orders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = 3 AND status = 'confirmed'
      ORDER BY created_at DESC
    `);
    
    console.log(`📊 Confirmed orders for rider 3: ${confirmedRider3Orders.length}`);
    if (confirmedRider3Orders.length > 0) {
      confirmedRider3Orders.forEach(order => {
        console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Created: ${order.created_at}`);
      });
    } else {
      console.log('❌ No confirmed orders found for rider 3');
    }

    // Check for shipped orders for rider 3
    console.log('\n🔍 Checking for shipped orders for rider 3...');
    const [shippedRider3Orders] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id = 3 AND status = 'shipped'
      ORDER BY created_at DESC
    `);
    
    console.log(`📊 Shipped orders for rider 3: ${shippedRider3Orders.length}`);
    if (shippedRider3Orders.length > 0) {
      shippedRider3Orders.forEach(order => {
        console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Created: ${order.created_at}`);
      });
    } else {
      console.log('❌ No shipped orders found for rider 3');
    }

    // Check status distribution for rider 3
    console.log('\n🔍 Status distribution for rider 3...');
    const [statusDistribution] = await connection.execute(`
      SELECT status, COUNT(*) as count
      FROM sales_orders 
      WHERE rider_id = 3
      GROUP BY status
      ORDER BY count DESC
    `);
    
    console.log('📊 Status distribution:');
    statusDistribution.forEach(status => {
      console.log(`  - "${status.status}": ${status.count} orders`);
    });

    // Check if there are any unassigned confirmed orders we could assign to rider 3
    console.log('\n🔍 Checking for unassigned confirmed orders...');
    const [unassignedConfirmed] = await connection.execute(`
      SELECT id, so_number, status, rider_id, client_id, created_at 
      FROM sales_orders 
      WHERE rider_id IS NULL AND status = 'confirmed'
      ORDER BY created_at DESC
      LIMIT 5
    `);
    
    console.log(`📊 Unassigned confirmed orders: ${unassignedConfirmed.length}`);
    unassignedConfirmed.forEach(order => {
      console.log(`  - ID: ${order.id}, SO: ${order.so_number}, Status: "${order.status}", Rider ID: ${order.rider_id}, Created: ${order.created_at}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await connection.end();
  }
}

checkRider3Confirmed();
