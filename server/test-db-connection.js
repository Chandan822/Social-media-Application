require('dotenv').config();
const mysql = require('mysql2/promise');

async function testConnection() {
  console.log('Testing database connection...\n');
  console.log('Configuration:');
  console.log(`  Host: ${process.env.DB_HOST}`);
  console.log(`  User: ${process.env.DB_USER}`);
  console.log(`  Database: ${process.env.DB_NAME}`);
  console.log(`  Port: ${process.env.DB_PORT || 3306}\n`);

  try {
    // First test connection without database
    console.log('Step 1: Testing MySQL server connection...');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT || 3306
    });
    
    console.log('✅ MySQL server connection successful!\n');

    // Check if database exists
    console.log('Step 2: Checking if database exists...');
    const [databases] = await connection.query(
      `SHOW DATABASES LIKE '${process.env.DB_NAME}'`
    );
    
    if (databases.length === 0) {
      console.log(`❌ Database '${process.env.DB_NAME}' does not exist!`);
      console.log(`\nTo create it, run: CREATE DATABASE ${process.env.DB_NAME};`);
      await connection.end();
      process.exit(1);
    }
    
    console.log(`✅ Database '${process.env.DB_NAME}' exists!\n`);
    
    // Test connection with database
    console.log('Step 3: Testing connection to database...');
    await connection.query(`USE ${process.env.DB_NAME}`);
    const [result] = await connection.query('SELECT 1+1 as test');
    console.log(`✅ Query test successful! Result: ${result[0].test}\n`);

    // Check tables
    console.log('Step 4: Checking database tables...');
    const [tables] = await connection.query('SHOW TABLES');
    
    if (tables.length === 0) {
      console.log('⚠️  Database is empty (no tables found)');
      console.log('You may need to run migrations.');
    } else {
      console.log(`✅ Found ${tables.length} tables:`);
      tables.forEach(table => {
        const tableName = Object.values(table)[0];
        console.log(`   - ${tableName}`);
      });
    }

    await connection.end();
    console.log('\n✅ All database connection tests passed!');
    process.exit(0);

  } catch (error) {
    console.error('\n❌ Database connection failed!');
    console.error('Error:', error.message);
    
    if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\nThis is an authentication error. Check your:');
      console.error('  - DB_USER in .env file');
      console.error('  - DB_PASSWORD in .env file');
    } else if (error.code === 'ECONNREFUSED') {
      console.error('\nMySQL server is not accepting connections. Check:');
      console.error('  - Is MySQL service running?');
      console.error('  - Is the port correct? (default: 3306)');
    }
    
    process.exit(1);
  }
}

testConnection();
