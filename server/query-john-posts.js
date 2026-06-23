require('dotenv').config();
const mysql = require('mysql2/promise');

async function queryJohnDoePosts() {
  console.log('Querying John Doe\'s posts from database...\n');

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ Connected to database successfully!\n');

    // Query to find John Doe's user_id
    const [users] = await connection.query(
      `SELECT user_id, first_name, last_name, email 
       FROM Users 
       WHERE first_name = 'John' AND last_name = 'Doe'`
    );

    if (users.length === 0) {
      console.log('❌ John Doe not found in database');
      await connection.end();
      return;
    }

    const johnDoe = users[0];
    console.log('User Information:');
    console.log(`  ID: ${johnDoe.user_id}`);
    console.log(`  Name: ${johnDoe.first_name} ${johnDoe.last_name}`);
    console.log(`  Email: ${johnDoe.email}\n`);

    // Count posts by John Doe
    const [countResult] = await connection.query(
      `SELECT COUNT(*) as post_count 
       FROM Posts 
       WHERE user_id = ?`,
      [johnDoe.user_id]
    );

    const postCount = countResult[0].post_count;
    console.log(`📊 Total Posts: ${postCount}\n`);

    // Get all posts by John Doe
    const [posts] = await connection.query(
      `SELECT post_id, content, image_url, video_url, created_at 
       FROM Posts 
       WHERE user_id = ? 
       ORDER BY created_at DESC`,
      [johnDoe.user_id]
    );

    if (posts.length > 0) {
      console.log('📝 Post Details:');
      console.log('─'.repeat(80));
      posts.forEach((post, index) => {
        console.log(`\n${index + 1}. Post ID: ${post.post_id}`);
        console.log(`   Content: ${post.content}`);
        console.log(`   Created: ${post.created_at}`);
        if (post.image_url) console.log(`   Image: ${post.image_url}`);
        if (post.video_url) console.log(`   Video: ${post.video_url}`);
      });
      console.log('\n' + '─'.repeat(80));
    }

    await connection.end();
    console.log('\n✅ Query completed successfully!');

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 Make sure MySQL server is running!');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 Check your database credentials in .env file');
    }
    process.exit(1);
  }
}

queryJohnDoePosts();
