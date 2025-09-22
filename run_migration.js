const mysql = require('mysql2/promise');

async function runMigration() {
  const connection = await mysql.createConnection({
    host: '102.130.125.52',
    port: 3306,
    user: 'impulsep_bryan',
    password: '@bo9511221.qwerty',
    database: 'impulsep_moonsun'
  });

  try {
    console.log('🔧 Running migration: Adding delivery_image field to sales_orders table...');
    
    // Add the delivery_image column
    await connection.execute(`
      ALTER TABLE \`sales_orders\` 
      ADD COLUMN \`delivery_image\` VARCHAR(500) DEFAULT NULL 
      COMMENT 'Path/URL of the delivery photo captured by rider' 
      AFTER \`received_by\`
    `);
    
    console.log('✅ Successfully added delivery_image column');
    
    // Create index for better performance
    await connection.execute(`
      CREATE INDEX \`idx_sales_orders_delivery_image\` 
      ON \`sales_orders\` (\`delivery_image\`)
    `);
    
    console.log('✅ Successfully created index on delivery_image column');
    
    // Verify the column was added
    const [columns] = await connection.execute(`
      DESCRIBE sales_orders
    `);
    
    const deliveryImageColumn = columns.find(col => col.Field === 'delivery_image');
    if (deliveryImageColumn) {
      console.log('✅ Verification: delivery_image column exists');
      console.log(`   - Type: ${deliveryImageColumn.Type}`);
      console.log(`   - Null: ${deliveryImageColumn.Null}`);
      console.log(`   - Default: ${deliveryImageColumn.Default}`);
    } else {
      console.log('❌ Verification failed: delivery_image column not found');
    }
    
    console.log('🎉 Migration completed successfully!');
    
  } catch (error) {
    if (error.code === 'ER_DUP_FIELDNAME') {
      console.log('ℹ️  delivery_image column already exists, skipping...');
    } else if (error.code === 'ER_DUP_KEYNAME') {
      console.log('ℹ️  Index already exists, skipping...');
    } else {
      console.error('❌ Migration failed:', error.message);
      throw error;
    }
  } finally {
    await connection.end();
  }
}

runMigration();
