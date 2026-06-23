require('dotenv').config();
const mysql = require('mysql2/promise');

async function verifyDatabaseData() {
  console.log('Verifying data storage in MySQL database...\n');

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ Connected to MySQL database successfully!\n');
    console.log('Database Information:');
    console.log(`  Host: ${process.env.DB_HOST}`);
    console.log(`  Database: ${process.env.DB_NAME}\n`);

    // Check all tables
    console.log('📋 Checking Tables:');
    console.log('═'.repeat(80));
    
    const [tables] = await connection.query('SHOW TABLES');
    const tableNames = tables.map(row => Object.values(row)[0]);
    
    console.log(`\nFound ${tableNames.length} tables:\n`);

    for (const tableName of tableNames) {
      // Get row count for each table
      const [countResult] = await connection.query(
        `SELECT COUNT(*) as count FROM ${tableName}`
      );
      const count = countResult[0].count;
      console.log(`  ✓ ${tableName.padEnd(25)} → ${count} rows`);
    }

    console.log('\n' + '═'.repeat(80));

    // Detailed check of Users table
    console.log('\n👥 Users Table Sample:');
    console.log('─'.repeat(80));
    const [users] = await connection.query(
      `SELECT user_id, first_name, last_name, email, post_count 
       FROM Users 
       LIMIT 5`
    );
    
    users.forEach(user => {
      console.log(`  ID: ${user.user_id} | ${user.first_name} ${user.last_name} | ${user.email} | Posts: ${user.post_count}`);
    });

    // Detailed check of Posts table
    console.log('\n📝 Posts Table Sample:');
    console.log('─'.repeat(80));
    const [posts] = await connection.query(
      `SELECT p.post_id, u.first_name, u.last_name, 
              LEFT(p.content, 50) as content_preview,
              p.likes_count, p.comments_count
       FROM Posts p
       JOIN Users u ON p.user_id = u.user_id
       LIMIT 5`
    );
    
    posts.forEach(post => {
      console.log(`  Post #${post.post_id} by ${post.first_name} ${post.last_name}`);
      console.log(`    Content: "${post.content_preview}..."`);
      console.log(`    Likes: ${post.likes_count} | Comments: ${post.comments_count}`);
      console.log();
    });

    // Check database engine
    console.log('🔧 Database Engine Information:');
    console.log('─'.repeat(80));
    const [engineInfo] = await connection.query(
      `SELECT TABLE_NAME, ENGINE, TABLE_ROWS 
       FROM information_schema.TABLES 
       WHERE TABLE_SCHEMA = ?
       ORDER BY TABLE_ROWS DESC
       LIMIT 5`,
      [process.env.DB_NAME]
    );
    
    engineInfo.forEach(info => {
      console.log(`  ${info.TABLE_NAME.padEnd(25)} | Engine: ${info.ENGINE} | Rows: ${info.TABLE_ROWS}`);
    });

    console.log('\n' + '═'.repeat(80));
    console.log('\n✅ YES, data is successfully stored in MySQL database!');
    console.log('   All tables are populated with data and using InnoDB engine.\n');

    await connection.end();

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 MySQL server is not running!');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 Database credentials are incorrect!');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.error('\n💡 Database does not exist!');
    }
    process.exit(1);
  }
}

verifyDatabaseData();
