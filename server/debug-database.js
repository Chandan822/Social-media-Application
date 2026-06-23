require('dotenv').config();
const mysql = require('mysql2/promise');

async function debugDatabase() {
  console.log('Debugging database to find why queries return 0 rows...\n');

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ Connected to database\n');

    // Check which database we're actually using
    const [dbResult] = await connection.query('SELECT DATABASE() as current_db');
    console.log(`Current Database: ${dbResult[0].current_db}\n`);

    // Check all databases
    console.log('Available Databases:');
    const [databases] = await connection.query('SHOW DATABASES');
    databases.forEach(db => console.log(`  - ${Object.values(db)[0]}`));
    console.log();

    // Count rows in Users table
    console.log('Checking Users table:');
    const [userCount] = await connection.query('SELECT COUNT(*) as count FROM Users');
    console.log(`  Total users: ${userCount[0].count}`);

    // Get first few users
    const [users] = await connection.query('SELECT * FROM Users LIMIT 5');
    console.log(`  Sample users (${users.length} shown):`);
    users.forEach(user => {
      console.log(`    ID: ${user.user_id} | ${user.first_name} ${user.last_name} | ${user.email}`);
    });
    console.log();

    // Count rows in Posts table
    console.log('Checking Posts table:');
    const [postCount] = await connection.query('SELECT COUNT(*) as count FROM Posts');
    console.log(`  Total posts: ${postCount[0].count}`);

    // Get first few posts
    const [posts] = await connection.query('SELECT * FROM Posts LIMIT 5');
    console.log(`  Sample posts (${posts.length} shown):`);
    posts.forEach(post => {
      console.log(`    Post ID: ${post.post_id} | User ID: ${post.user_id} | Content: ${post.content.substring(0, 40)}...`);
    });
    console.log();

    // Check specifically for John Doe
    console.log('Searching for John Doe:');
    const [johnDoe] = await connection.query(
      "SELECT * FROM Users WHERE first_name = 'John' AND last_name = 'Doe'"
    );
    
    if (johnDoe.length === 0) {
      console.log('  ❌ John Doe NOT found in database!');
      console.log('\n  Searching with LIKE pattern:');
      const [johnLike] = await connection.query(
        "SELECT * FROM Users WHERE first_name LIKE '%John%' OR last_name LIKE '%Doe%'"
      );
      console.log(`  Found ${johnLike.length} users matching John or Doe:`);
      johnLike.forEach(user => {
        console.log(`    ID: ${user.user_id} | ${user.first_name} ${user.last_name} | ${user.email}`);
      });
    } else {
      console.log(`  ✅ Found ${johnDoe.length} user(s):`);
      johnDoe.forEach(user => {
        console.log(`    ID: ${user.user_id} | ${user.first_name} ${user.last_name} | ${user.email}`);
      });
      
      // Check his posts
      const [hisPosts] = await connection.query(
        'SELECT * FROM Posts WHERE user_id = ?',
        [johnDoe[0].user_id]
      );
      console.log(`\n  John Doe's posts: ${hisPosts.length}`);
      hisPosts.forEach(post => {
        console.log(`    Post ID: ${post.post_id} | ${post.content}`);
      });
    }

    await connection.end();

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

debugDatabase();
