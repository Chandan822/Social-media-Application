# SOCIAL FEED APPLICATION
## Database Management System Project Report

**Academic Year:** 2024-2025  
**Submission Date:** November 11, 2025

---

## Team Details

| S.No | Name | Roll Number |
|------|------|-------------|
| 1 | Chandan R | PES1UG23AM917 |
| 2 | Sourabh S M | PES1UG23AM313 |

**Project Repository:** https://github.com/Sourabh-coder369/Social-Feed-Application

---

## TABLE OF CONTENTS

1. [Abstract](#abstract)
2. [User Requirements Specification](#user-requirements-specification)
3. [Software & Tools Used](#software-tools-used)
4. [ER Diagram](#er-diagram)
5. [Relational Schema](#relational-schema)
6. [DDL Commands](#ddl-commands)
7. [CRUD Operations](#crud-operations)
8. [Application Features & Screenshots](#application-features)
9. [Advanced Database Features](#advanced-database-features)
10. [Code Snippets](#code-snippets)
11. [Conclusion](#conclusion)

---

## 1. ABSTRACT

The **Social Feed Application** is a comprehensive full-stack social media platform demonstrating advanced database management concepts and modern web development practices. This project implements a robust relational database system using MySQL 8.0 with normalized schema design, automated triggers, stored procedures, and functions.

### Project Overview

The application enables users to:
- Create and manage user profiles with authentication
- Share posts with images and videos
- Engage through comments and likes
- Build social connections via friend requests and followers
- Receive real-time notifications

### Technical Highlights

- **Database:** MySQL 8.0 with 8 normalized tables (3NF)
- **Backend:** Node.js + Express.js with RESTful API architecture
- **Frontend:** React.js with Vite and Tailwind CSS
- **Authentication:** JWT-based secure authentication with bcrypt password hashing
- **Database Features:** 6 Triggers, 3 Stored Procedures, 3 Functions
- **API Design:** RESTful endpoints with comprehensive validation

### Key Learning Outcomes

- Database normalization and schema design
- Implementation of referential integrity constraints
- Automated data management using triggers
- Complex query optimization using stored procedures
- Secure authentication and authorization
- Full-stack application development

---

## 2. USER REQUIREMENTS SPECIFICATION

### 2.1 Functional Requirements

#### FR1: User Management
- **FR1.1** Users shall be able to register with email, password, name, and date of birth
- **FR1.2** Users shall be able to login with email and password
- **FR1.3** Users shall be able to update their profile information
- **FR1.4** Users shall have a unique profile with profile picture
- **FR1.5** System shall store multiple phone numbers for each user
- **FR1.6** System shall automatically track user statistics (post count, followers, following)

#### FR2: Post Management
- **FR2.1** Users shall be able to create posts with text content
- **FR2.2** Users shall be able to attach images to posts
- **FR2.3** Users shall be able to attach video URLs to posts
- **FR2.4** Users shall be able to view their own posts
- **FR2.5** Users shall be able to delete their posts
- **FR2.6** System shall track likes count and comments count for each post
- **FR2.7** Posts shall display creation timestamp

#### FR3: Comment System
- **FR3.1** Users shall be able to comment on posts
- **FR3.2** Users shall be able to reply to other comments (nested comments)
- **FR3.3** Users shall be able to view all comments on a post
- **FR3.4** Users shall be able to delete their own comments
- **FR3.5** System shall track likes count for each comment

#### FR4: Like System
- **FR4.1** Users shall be able to like posts
- **FR4.2** Users shall be able to like comments
- **FR4.3** Users shall be able to unlike posts and comments
- **FR4.4** System shall prevent duplicate likes from same user
- **FR4.5** System shall automatically update like counters

#### FR5: Social Connections
- **FR5.1** Users shall be able to send friend requests
- **FR5.2** Users shall be able to accept/reject friend requests
- **FR5.3** Users shall be able to view their friends list
- **FR5.4** Users shall be able to follow other users
- **FR5.5** System shall track followers and following count

#### FR6: Notification System
- **FR6.1** Users shall receive notifications for likes on their posts
- **FR6.2** Users shall receive notifications for comments on their posts
- **FR6.3** Users shall receive notifications for friend requests
- **FR6.4** Users shall be able to mark notifications as read
- **FR6.5** System shall categorize notifications by type

#### FR7: Admin Dashboard
- **FR7.1** Admin shall view total users count
- **FR7.2** Admin shall view total posts count
- **FR7.3** Admin shall view total comments count
- **FR7.4** Admin shall view total likes count
- **FR7.5** Admin shall view system statistics

### 2.2 Non-Functional Requirements

#### NFR1: Security
- Passwords must be hashed using bcrypt with salt rounds
- JWT tokens for session management
- Input validation and sanitization
- SQL injection prevention through parameterized queries
- XSS protection

#### NFR2: Performance
- Database queries optimized with indexes
- Pagination for large data sets
- Connection pooling for database
- Efficient trigger execution

#### NFR3: Reliability
- Foreign key constraints for referential integrity
- Atomic transactions for critical operations
- Error handling and logging
- Data validation at multiple layers

#### NFR4: Usability
- Responsive design for mobile and desktop
- Intuitive user interface
- Real-time feedback for user actions
- Clear error messages

#### NFR5: Scalability
- Modular architecture
- RESTful API design
- Normalized database schema
- Efficient indexing strategy

---

## 3. SOFTWARE & TOOLS USED

### 3.1 Database Management System

| Software | Version | Purpose |
|----------|---------|---------|
| **MySQL** | 8.0+ | Relational Database Management System |
| **MySQL Workbench** | Latest | Database design and administration |
| **Knex.js** | ^2.5.0 | SQL query builder and migrations |

### 3.2 Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | 16+ | JavaScript runtime environment |
| **Express.js** | ^4.18.0 | Web application framework |
| **JWT** | ^9.0.0 | JSON Web Token for authentication |
| **bcrypt** | ^5.1.0 | Password hashing |
| **mysql2** | ^3.6.0 | MySQL client for Node.js |
| **dotenv** | ^16.0.0 | Environment variable management |
| **cors** | ^2.8.5 | Cross-origin resource sharing |
| **multer** | ^1.4.5 | File upload handling |

### 3.3 Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | ^18.2.0 | UI library |
| **Vite** | ^4.4.0 | Build tool and dev server |
| **React Router** | ^6.15.0 | Client-side routing |
| **Axios** | ^1.5.0 | HTTP client |
| **Tailwind CSS** | ^3.3.0 | Utility-first CSS framework |
| **React Query** | ^4.32.0 | Data fetching and caching |

### 3.4 Development Tools

| Tool | Purpose |
|------|---------|
| **Visual Studio Code** | Code editor |
| **Postman** | API testing |
| **Git** | Version control |
| **GitHub** | Code repository hosting |
| **npm** | Package manager |
| **ESLint** | Code linting |
| **Prettier** | Code formatting |

### 3.5 Programming Languages

- **JavaScript (ES6+)** - Frontend and Backend
- **SQL** - Database queries, procedures, functions, triggers
- **HTML5** - Markup
- **CSS3** - Styling

---

## 4. ER DIAGRAM

### 4.1 Entity-Relationship Diagram

The Social Feed Application database consists of 8 main entities with their relationships:

```
┌─────────────┐
│    USERS    │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼──────────┐
│  PHONENUMBERS   │
└─────────────────┘

┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    USERS    │───────│    POSTS    │───────│  COMMENTS   │
└──────┬──────┘  1:N  └──────┬──────┘  1:N  └──────┬──────┘
       │                      │                      │
       │                      │                      │
       │ 1:N                  │ 1:N                  │ 1:N
       │                      │                      │
┌──────▼──────────┐    ┌──────▼──────────┐    ┌─────▼──────┐
│  NOTIFICATIONS  │    │     LIKES       │────│  COMMENTS  │
└─────────────────┘    └─────────────────┘    │  (self)    │
                                               └────────────┘

┌─────────────┐       ┌─────────────┐
│    USERS    │───────│   FRIENDS   │
└──────┬──────┘  N:M  └─────────────┘
       │
       │ N:M
       │
┌──────▼──────────┐
│   FOLLOWERS     │
└─────────────────┘
```

### 4.2 Entity Descriptions

#### 1. USERS
- **Primary Key:** user_id
- **Attributes:** first_name, last_name, email (unique), password_hash, date_of_birth, profile_pic_URL, followers_count, following_count, post_count, created_at

#### 2. PHONENUMBERS
- **Primary Key:** phone_id
- **Foreign Key:** user_id → Users(user_id)
- **Attributes:** phone_number

#### 3. POSTS
- **Primary Key:** post_id
- **Foreign Key:** user_id → Users(user_id)
- **Attributes:** content, image_url, video_url, likes_count, comments_count, created_at

#### 4. COMMENTS
- **Primary Key:** comment_id
- **Foreign Keys:** 
  - post_id → Posts(post_id)
  - user_id → Users(user_id)
  - reply_to → Comments(comment_id)
- **Attributes:** content, likes_count, created_at

#### 5. LIKES
- **Primary Key:** like_id
- **Foreign Keys:**
  - user_id → Users(user_id)
  - post_id → Posts(post_id)
  - comment_id → Comments(comment_id)
- **Attributes:** like_type (post/comment), liked_at

#### 6. FRIENDS
- **Primary Key:** friendship_id
- **Foreign Keys:**
  - user_id → Users(user_id)
  - recipient_id → Users(user_id)
- **Attributes:** is_accepted, status (pending/accepted/blocked), created_at

#### 7. FOLLOWERS
- **Primary Key:** follower_id
- **Foreign Keys:**
  - user_id → Users(user_id)
  - followed_user_id → Users(user_id)
- **Attributes:** created_at

#### 8. NOTIFICATIONS
- **Primary Key:** n_id
- **Foreign Key:** user_id → Users(user_id)
- **Attributes:** content, notification_type, is_read, created_at

### 4.3 Relationship Cardinalities

| Relationship | Cardinality | Description |
|--------------|-------------|-------------|
| Users → PhoneNumbers | 1:N | One user can have multiple phone numbers |
| Users → Posts | 1:N | One user can create multiple posts |
| Posts → Comments | 1:N | One post can have multiple comments |
| Comments → Comments | 1:N | One comment can have multiple replies |
| Users → Comments | 1:N | One user can make multiple comments |
| Users/Posts → Likes | N:M | Many users can like many posts |
| Users/Comments → Likes | N:M | Many users can like many comments |
| Users → Friends | N:M | Many users can be friends with many users |
| Users → Followers | N:M | Many users can follow many users |
| Users → Notifications | 1:N | One user can have multiple notifications |

---

## 5. RELATIONAL SCHEMA

### 5.1 Schema Design (3rd Normal Form)

#### Users Table
```
Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    date_of_birth DATE NOT NULL,
    followers_count INT DEFAULT 0,
    following_count INT DEFAULT 0,
    profile_pic_URL VARCHAR(255),
    post_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_users_email (email)
)
```

#### PhoneNumbers Table
```
PhoneNumbers (
    phone_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
)
```

#### Posts Table
```
Posts (
    post_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    image_url VARCHAR(255),
    video_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    likes_count INT DEFAULT 0,
    comments_count INT DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_posts_user_created (user_id, created_at)
)
```

#### Comments Table
```
Comments (
    comment_id INT PRIMARY KEY AUTO_INCREMENT,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    likes_count INT DEFAULT 0,
    reply_to INT DEFAULT NULL,
    FOREIGN KEY (post_id) REFERENCES Posts(post_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (reply_to) REFERENCES Comments(comment_id) ON DELETE CASCADE,
    INDEX idx_comments_post (post_id)
)
```

#### Likes Table
```
Likes (
    like_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    post_id INT,
    comment_id INT,
    like_type ENUM('post','comment') NOT NULL,
    liked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES Posts(post_id) ON DELETE CASCADE,
    FOREIGN KEY (comment_id) REFERENCES Comments(comment_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_post_like (user_id, post_id),
    UNIQUE KEY unique_user_comment_like (user_id, comment_id),
    INDEX idx_likes_user_post_comment (user_id, post_id, comment_id)
)
```

#### Friends Table
```
Friends (
    friendship_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    recipient_id INT NOT NULL,
    is_accepted BOOLEAN DEFAULT FALSE,
    status ENUM('pending','accepted','blocked') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (recipient_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_friendship (user_id, recipient_id)
)
```

#### Followers Table
```
Followers (
    follower_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    followed_user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (followed_user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_follow (user_id, followed_user_id),
    INDEX idx_followers_user (user_id),
    INDEX idx_followers_followed_user (followed_user_id)
)
```

#### Notifications Table
```
Notifications (
    n_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    content VARCHAR(255) NOT NULL,
    notification_type ENUM('like','comment','friend_request','other') DEFAULT 'other',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_notifications_user_read (user_id, is_read)
)
```

### 5.2 Normalization Details

**First Normal Form (1NF):**
- All tables have atomic values
- No repeating groups
- Each cell contains single value

**Second Normal Form (2NF):**
- All tables are in 1NF
- No partial dependencies
- All non-key attributes fully dependent on primary key

**Third Normal Form (3NF):**
- All tables are in 2NF
- No transitive dependencies
- All attributes directly dependent on primary key
- PhoneNumbers separated from Users (multi-valued dependency)

---

## 6. DDL COMMANDS

### 6.1 Database Creation

```sql
-- Create Database
CREATE DATABASE socialfeed;
USE socialfeed;
```

### 6.2 Table Creation Commands

#### Create Users Table
```sql
CREATE TABLE Users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  date_of_birth DATE NOT NULL,
  followers_count INT NOT NULL DEFAULT 0,
  following_count INT NOT NULL DEFAULT 0,
  profile_pic_URL VARCHAR(255),
  post_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### Create PhoneNumbers Table
```sql
CREATE TABLE PhoneNumbers (
  phone_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  CONSTRAINT fk_phone_user FOREIGN KEY (user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### Create Posts Table
```sql
CREATE TABLE Posts (
  post_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  image_url VARCHAR(255),
  video_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  likes_count INT NOT NULL DEFAULT 0,
  comments_count INT NOT NULL DEFAULT 0,
  CONSTRAINT fk_post_user FOREIGN KEY (user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  INDEX idx_posts_user_created (user_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### Create Comments Table
```sql
CREATE TABLE Comments (
  comment_id INT AUTO_INCREMENT PRIMARY KEY,
  post_id INT NOT NULL,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  likes_count INT NOT NULL DEFAULT 0,
  reply_to INT DEFAULT NULL,
  CONSTRAINT fk_comment_post FOREIGN KEY (post_id) 
    REFERENCES Posts(post_id) ON DELETE CASCADE,
  CONSTRAINT fk_comment_user FOREIGN KEY (user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  CONSTRAINT fk_comment_reply FOREIGN KEY (reply_to) 
    REFERENCES Comments(comment_id) ON DELETE CASCADE,
  INDEX idx_comments_post (post_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### Create Likes Table
```sql
CREATE TABLE Likes (
  like_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  post_id INT,
  comment_id INT,
  like_type ENUM('post','comment') NOT NULL,
  liked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_like_user FOREIGN KEY (user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  CONSTRAINT fk_like_post FOREIGN KEY (post_id) 
    REFERENCES Posts(post_id) ON DELETE CASCADE,
  CONSTRAINT fk_like_comment FOREIGN KEY (comment_id) 
    REFERENCES Comments(comment_id) ON DELETE CASCADE,
  CONSTRAINT chk_like_target CHECK (
    (post_id IS NOT NULL AND comment_id IS NULL AND like_type='post')
    OR
    (comment_id IS NOT NULL AND post_id IS NULL AND like_type='comment')
  ),
  INDEX idx_likes_user_post_comment (user_id, post_id, comment_id),
  UNIQUE KEY unique_user_post_like (user_id, post_id),
  UNIQUE KEY unique_user_comment_like (user_id, comment_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### Create Friends Table
```sql
CREATE TABLE Friends (
  friendship_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  recipient_id INT NOT NULL,
  is_accepted BOOLEAN DEFAULT FALSE,
  status ENUM('pending','accepted','blocked') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_friend_user FOREIGN KEY (user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  CONSTRAINT fk_friend_recipient FOREIGN KEY (recipient_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  UNIQUE KEY unique_friendship (user_id, recipient_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### Create Notifications Table
```sql
CREATE TABLE Notifications (
  n_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  content VARCHAR(255) NOT NULL,
  notification_type ENUM('like','comment','friend_request','other') DEFAULT 'other',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notification_user FOREIGN KEY (user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  INDEX idx_notifications_user_read (user_id, is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

#### Create Followers Table
```sql
CREATE TABLE Followers (
  follower_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  followed_user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_follower_user FOREIGN KEY (user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  CONSTRAINT fk_followed_user FOREIGN KEY (followed_user_id) 
    REFERENCES Users(user_id) ON DELETE CASCADE,
  CONSTRAINT unique_follow UNIQUE (user_id, followed_user_id),
  INDEX idx_followers_user (user_id),
  INDEX idx_followers_followed_user (followed_user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## 7. CRUD OPERATIONS

### 7.1 CREATE Operations

#### Insert User
```sql
INSERT INTO Users (first_name, last_name, email, password_hash, date_of_birth, profile_pic_URL) 
VALUES ('John', 'Doe', 'john.doe@example.com', 
        '$2b$10$e6oNA23EaFdhk.9lH9o0Ru46oUsoRZOjdI/nFPGGbxNYadF1lww2e', 
        '1990-05-15', 'https://i.pravatar.cc/150?img=1');
```

**Screenshot:**  
![Insert Operation](./images/insert.png)

#### Insert Post
```sql
INSERT INTO Posts (user_id, content, image_url) 
VALUES (1, 'Beautiful sunset today! 🌅', 'https://picsum.photos/800/600?random=1');
```

**Screenshot:**  
![Create Post](./images/create%20posyt.png)

#### Insert Comment
```sql
INSERT INTO Comments (post_id, user_id, content) 
VALUES (1, 2, 'Great post!');
```

**Screenshot:**  
![Comment](./images/comment.png)

#### Insert Like
```sql
INSERT INTO Likes (user_id, post_id, like_type) 
VALUES (2, 1, 'post');
```

### 7.2 READ Operations

#### Select All Users
```sql
SELECT user_id, first_name, last_name, email, post_count 
FROM Users;
```

**Screenshot:**  
![Select Operation](./images/select.png)

#### Select User with Posts (JOIN)
```sql
SELECT u.user_id, u.first_name, u.last_name, 
       p.post_id, p.content, p.likes_count, p.comments_count
FROM Users u
LEFT JOIN Posts p ON u.user_id = p.user_id
WHERE u.user_id = 1;
```

#### Select Posts with Comments Count
```sql
SELECT p.post_id, p.content, p.likes_count, p.comments_count,
       u.first_name, u.last_name
FROM Posts p
INNER JOIN Users u ON p.user_id = u.user_id
ORDER BY p.created_at DESC;
```

### 7.3 UPDATE Operations

#### Update User Profile
```sql
UPDATE Users 
SET first_name = 'Jane', last_name = 'Smith' 
WHERE user_id = 1;
```

**Screenshot:**  
![Update Operation](./images/update.png)

#### Update Post Content
```sql
UPDATE Posts 
SET content = 'Updated post content!' 
WHERE post_id = 1 AND user_id = 1;
```

#### Mark Notification as Read
```sql
UPDATE Notifications 
SET is_read = TRUE 
WHERE n_id = 1 AND user_id = 1;
```

### 7.4 DELETE Operations

#### Delete Post
```sql
DELETE FROM Posts 
WHERE post_id = 1 AND user_id = 1;
```

**Screenshot:**  
![Delete Operation](./images/delete.png)

#### Delete Comment
```sql
DELETE FROM Comments 
WHERE comment_id = 1 AND user_id = 1;
```

#### Unlike a Post
```sql
DELETE FROM Likes 
WHERE user_id = 1 AND post_id = 2 AND like_type = 'post';
```

---

## 8. APPLICATION FEATURES & SCREENSHOTS

### 8.1 User Authentication

#### Feature 1: User Registration
- Users can register with email, password, name, and date of birth
- Passwords are hashed using bcrypt before storage
- Email validation ensures uniqueness

#### Feature 2: User Login
- JWT-based authentication
- Secure session management
- Remember me functionality

### 8.2 Post Management

#### Feature 3: Create Post
Users can create posts with:
- Text content
- Image uploads
- Video URLs
- Automatic timestamp

**Screenshot:**  
![Create Post](./images/create%20posyt.png)

#### Feature 4: View Feed
- Display all posts in chronological order
- Show post author information
- Display likes and comments count
- Infinite scroll pagination

### 8.3 Social Interactions

#### Feature 5: Comment System
- Add comments to posts
- Reply to existing comments (nested)
- View all comments thread
- Delete own comments

**Screenshot:**  
![Comments](./images/comment.png)

#### Feature 6: Like System
- Like/unlike posts
- Like/unlike comments
- Real-time like counter updates
- Visual feedback on liked items

### 8.4 Friend System

#### Feature 7: Send Friend Request
- Search for users
- Send friend requests
- View pending requests

**Screenshot:**  
![Send Friend Request](./images/send%20friend%20request.png)

#### Feature 8: View Friends
- Display all friends
- Search through friends list
- View friend profiles

**Screenshot:**  
![View Friends and Search](./images/view%20friends%20and%20search.png)

#### Feature 9: Follow Users
- Follow/unfollow functionality
- View followers count
- View following count

**Screenshot:**  
![Follow](./images/follow.png)

### 8.5 Notification System

#### Feature 10: Notifications
- Receive notifications for:
  - New likes on posts
  - New comments on posts
  - Friend requests
  - Other social interactions
- Mark as read/unread
- Notification badge counter

**Screenshot:**  
![Notifications](./images/notification.png)

### 8.6 User Profile

#### Feature 11: Profile Management
- View user profile
- Display user statistics (posts, followers, following)
- Profile picture display
- Edit profile information

### 8.7 Admin Features

#### Feature 12: Admin Dashboard
- View total users
- View total posts
- View total comments
- View total likes
- System statistics and analytics

---

## 9. ADVANCED DATABASE FEATURES

### 9.1 Database Triggers

#### Trigger 1: After Post Insert
**Purpose:** Automatically increment user's post_count when a new post is created

```sql
CREATE TRIGGER after_post_insert
AFTER INSERT ON Posts
FOR EACH ROW
BEGIN
  UPDATE Users
  SET post_count = post_count + 1
  WHERE user_id = NEW.user_id;
END;
```

**Screenshot:**  
![Trigger](./images/trigger.png)

#### Trigger 2: After Post Delete
**Purpose:** Automatically decrement user's post_count when a post is deleted

```sql
CREATE TRIGGER after_post_delete
AFTER DELETE ON Posts
FOR EACH ROW
BEGIN
  UPDATE Users
  SET post_count = GREATEST(0, post_count - 1)
  WHERE user_id = OLD.user_id;
END;
```

#### Trigger 3: After Like Insert
**Purpose:** Automatically increment likes_count on posts or comments

```sql
CREATE TRIGGER after_like_insert
AFTER INSERT ON Likes
FOR EACH ROW
BEGIN
  IF NEW.like_type = 'post' AND NEW.post_id IS NOT NULL THEN
    UPDATE Posts
    SET likes_count = likes_count + 1
    WHERE post_id = NEW.post_id;
  ELSEIF NEW.like_type = 'comment' AND NEW.comment_id IS NOT NULL THEN
    UPDATE Comments
    SET likes_count = likes_count + 1
    WHERE comment_id = NEW.comment_id;
  END IF;
END;
```

#### Trigger 4: After Like Delete
**Purpose:** Automatically decrement likes_count when a like is removed

```sql
CREATE TRIGGER after_like_delete
AFTER DELETE ON Likes
FOR EACH ROW
BEGIN
  IF OLD.like_type = 'post' AND OLD.post_id IS NOT NULL THEN
    UPDATE Posts
    SET likes_count = GREATEST(0, likes_count - 1)
    WHERE post_id = OLD.post_id;
  ELSEIF OLD.like_type = 'comment' AND OLD.comment_id IS NOT NULL THEN
    UPDATE Comments
    SET likes_count = GREATEST(0, likes_count - 1)
    WHERE comment_id = OLD.comment_id;
  END IF;
END;
```

#### Trigger 5: After Comment Insert
**Purpose:** Automatically increment comments_count on posts

```sql
CREATE TRIGGER after_comment_insert
AFTER INSERT ON Comments
FOR EACH ROW
BEGIN
  UPDATE Posts
  SET comments_count = comments_count + 1
  WHERE post_id = NEW.post_id;
END;
```

#### Trigger 6: After Comment Delete
**Purpose:** Automatically decrement comments_count when a comment is deleted

```sql
CREATE TRIGGER after_comment_delete
AFTER DELETE ON Comments
FOR EACH ROW
BEGIN
  UPDATE Posts
  SET comments_count = GREATEST(0, comments_count - 1)
  WHERE post_id = OLD.post_id;
END;
```

### 9.2 Stored Procedures

#### Procedure 1: GetUserPosts
**Purpose:** Retrieve paginated posts for a specific user

```sql
CREATE PROCEDURE GetUserPosts(
  IN uid INT,
  IN page INT,
  IN pageSize INT
)
BEGIN
  DECLARE offsetVal INT;
  
  IF page < 1 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Page must be greater than 0';
  END IF;
  
  SET offsetVal = (page - 1) * pageSize;
  
  SELECT p.post_id, p.user_id, p.content, p.image_url, p.video_url,
         p.created_at, p.likes_count, p.comments_count,
         u.first_name, u.last_name, u.profile_pic_URL
  FROM Posts p
  INNER JOIN Users u ON p.user_id = u.user_id
  WHERE p.user_id = uid
  ORDER BY p.created_at DESC
  LIMIT pageSize OFFSET offsetVal;
END;
```

**Screenshot:**  
![Procedure](./images/procedure.png)

#### Procedure 2: GetTopLikedPosts
**Purpose:** Retrieve most liked posts

```sql
CREATE PROCEDURE GetTopLikedPosts(IN limitCount INT)
BEGIN
  SELECT p.post_id, p.user_id, p.content, p.likes_count,
         u.first_name, u.last_name
  FROM Posts p
  INNER JOIN Users u ON p.user_id = u.user_id
  ORDER BY p.likes_count DESC, p.created_at DESC
  LIMIT limitCount;
END;
```

#### Procedure 3: SendNotification
**Purpose:** Create a new notification for a user

```sql
CREATE PROCEDURE SendNotification(
  IN uid INT,
  IN n_content VARCHAR(255),
  IN n_type VARCHAR(50)
)
BEGIN
  DECLARE new_notification_id INT;
  
  IF NOT EXISTS (SELECT 1 FROM Users WHERE user_id = uid) THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'User does not exist';
  END IF;
  
  INSERT INTO Notifications (user_id, content, notification_type)
  VALUES (uid, n_content, n_type);
  
  SET new_notification_id = LAST_INSERT_ID();
  SELECT new_notification_id AS notification_id;
END;
```

### 9.3 Stored Functions

#### Function 1: GetUserAge
**Purpose:** Calculate user's age from date of birth

```sql
CREATE FUNCTION GetUserAge(uid INT)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE user_dob DATE;
  DECLARE user_age INT;
  
  SELECT date_of_birth INTO user_dob
  FROM Users WHERE user_id = uid;
  
  IF user_dob IS NULL THEN
    RETURN NULL;
  END IF;
  
  SET user_age = TIMESTAMPDIFF(YEAR, user_dob, CURDATE());
  RETURN user_age;
END;
```

**Screenshot:**  
![Function](./images/function.png)

#### Function 2: GetTotalLikesForUser
**Purpose:** Calculate total likes across all user's posts

```sql
CREATE FUNCTION GetTotalLikesForUser(uid INT)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE total_likes INT;
  
  SELECT COALESCE(SUM(likes_count), 0) INTO total_likes
  FROM Posts WHERE user_id = uid;
  
  RETURN total_likes;
END;
```

#### Function 3: GetUnreadNotifications
**Purpose:** Count unread notifications for a user

```sql
CREATE FUNCTION GetUnreadNotifications(uid INT)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE unread_count INT;
  
  SELECT COUNT(*) INTO unread_count
  FROM Notifications
  WHERE user_id = uid AND is_read = FALSE;
  
  RETURN unread_count;
END;
```

### 9.4 Complex Queries

#### Nested Query 1: Users with Above Average Posts
```sql
SELECT user_id, first_name, last_name, post_count
FROM Users
WHERE post_count > (
  SELECT AVG(post_count) FROM Users
)
ORDER BY post_count DESC;
```

#### Nested Query 2: Posts with Above Average Likes
```sql
SELECT p.post_id, p.content, p.likes_count,
       u.first_name, u.last_name
FROM Posts p
JOIN Users u ON p.user_id = u.user_id
WHERE p.likes_count > (
  SELECT AVG(likes_count) FROM Posts
);
```

#### Join Query 1: Posts with User and Comment Details
```sql
SELECT p.post_id, p.content, 
       u.first_name AS author_first, u.last_name AS author_last,
       c.comment_id, c.content AS comment_text,
       cu.first_name AS commenter_first, cu.last_name AS commenter_last
FROM Posts p
INNER JOIN Users u ON p.user_id = u.user_id
LEFT JOIN Comments c ON p.post_id = c.post_id
LEFT JOIN Users cu ON c.user_id = cu.user_id
ORDER BY p.created_at DESC, c.created_at ASC;
```

#### Join Query 2: User Friends with Mutual Friends Count
```sql
SELECT u1.user_id, u1.first_name, u1.last_name,
       u2.user_id AS friend_id, u2.first_name AS friend_first,
       u2.last_name AS friend_last,
       COUNT(DISTINCT f2.recipient_id) AS mutual_friends
FROM Users u1
JOIN Friends f1 ON u1.user_id = f1.user_id
JOIN Users u2 ON f1.recipient_id = u2.user_id
LEFT JOIN Friends f2 ON u1.user_id = f2.user_id 
  AND f2.recipient_id IN (
    SELECT recipient_id FROM Friends WHERE user_id = u2.user_id
  )
WHERE f1.is_accepted = TRUE
GROUP BY u1.user_id, u2.user_id;
```

#### Aggregate Query 1: User Engagement Statistics
```sql
SELECT u.user_id, u.first_name, u.last_name,
       COUNT(DISTINCT p.post_id) AS total_posts,
       SUM(p.likes_count) AS total_likes_received,
       SUM(p.comments_count) AS total_comments_received,
       COUNT(DISTINCT l.like_id) AS total_likes_given
FROM Users u
LEFT JOIN Posts p ON u.user_id = p.user_id
LEFT JOIN Likes l ON u.user_id = l.user_id
GROUP BY u.user_id
ORDER BY total_posts DESC;
```

#### Aggregate Query 2: Daily Post Activity
```sql
SELECT DATE(created_at) AS post_date,
       COUNT(*) AS posts_count,
       SUM(likes_count) AS total_likes,
       SUM(comments_count) AS total_comments
FROM Posts
GROUP BY DATE(created_at)
ORDER BY post_date DESC;
```

#### Aggregate Query 3: Most Active Users
```sql
SELECT u.user_id, u.first_name, u.last_name,
       u.post_count,
       COUNT(DISTINCT c.comment_id) AS comments_made,
       COUNT(DISTINCT l.like_id) AS likes_given,
       (u.post_count + COUNT(DISTINCT c.comment_id) + 
        COUNT(DISTINCT l.like_id)) AS total_activity
FROM Users u
LEFT JOIN Comments c ON u.user_id = c.user_id
LEFT JOIN Likes l ON u.user_id = l.user_id
GROUP BY u.user_id
ORDER BY total_activity DESC
LIMIT 10;
```

---

## 10. CODE SNIPPETS

### 10.1 Invoking Stored Procedures

#### Example 1: Call GetUserPosts Procedure
```sql
-- Get posts for user 1, page 1, with 10 posts per page
CALL GetUserPosts(1, 1, 10);
```

**From Node.js:**
```javascript
const getUserPosts = async (userId, page = 1, pageSize = 10) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    const [results] = await connection.query(
      'CALL GetUserPosts(?, ?, ?)',
      [userId, page, pageSize]
    );
    return results[0]; // First result set
  } finally {
    await connection.end();
  }
};
```

#### Example 2: Call GetTopLikedPosts Procedure
```sql
-- Get top 5 most liked posts
CALL GetTopLikedPosts(5);
```

**From Node.js:**
```javascript
const getTopPosts = async (limit = 10) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    const [results] = await connection.query(
      'CALL GetTopLikedPosts(?)',
      [limit]
    );
    return results[0];
  } finally {
    await connection.end();
  }
};
```

#### Example 3: Call SendNotification Procedure
```sql
-- Send a notification to user 1
CALL SendNotification(1, 'You have a new follower', 'other');
```

**From Node.js:**
```javascript
const sendNotification = async (userId, content, type) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    const [results] = await connection.query(
      'CALL SendNotification(?, ?, ?)',
      [userId, content, type]
    );
    return results[0][0]; // Returns notification_id
  } finally {
    await connection.end();
  }
};
```

### 10.2 Invoking Stored Functions

#### Example 1: Use GetUserAge Function
```sql
-- Get age of user with ID 1
SELECT user_id, first_name, last_name, 
       GetUserAge(user_id) AS age
FROM Users
WHERE user_id = 1;
```

**From Node.js:**
```javascript
const getUserWithAge = async (userId) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    const [rows] = await connection.query(
      `SELECT user_id, first_name, last_name,
              GetUserAge(user_id) AS age
       FROM Users WHERE user_id = ?`,
      [userId]
    );
    return rows[0];
  } finally {
    await connection.end();
  }
};
```

#### Example 2: Use GetTotalLikesForUser Function
```sql
-- Get total likes for all users
SELECT user_id, first_name, last_name,
       GetTotalLikesForUser(user_id) AS total_likes
FROM Users
ORDER BY total_likes DESC;
```

**From Node.js:**
```javascript
const getUsersWithLikes = async () => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    const [rows] = await connection.query(
      `SELECT user_id, first_name, last_name,
              GetTotalLikesForUser(user_id) AS total_likes
       FROM Users
       ORDER BY total_likes DESC`
    );
    return rows;
  } finally {
    await connection.end();
  }
};
```

#### Example 3: Use GetUnreadNotifications Function
```sql
-- Get unread notifications count for user 1
SELECT GetUnreadNotifications(1) AS unread_count;
```

**From Node.js:**
```javascript
const getUnreadCount = async (userId) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    const [rows] = await connection.query(
      'SELECT GetUnreadNotifications(?) AS unread_count',
      [userId]
    );
    return rows[0].unread_count;
  } finally {
    await connection.end();
  }
};
```

### 10.3 Trigger Execution Examples

Triggers execute automatically. Here are examples of operations that invoke triggers:

#### Trigger Example 1: Post Creation (Invokes after_post_insert)
```sql
-- This INSERT will automatically trigger after_post_insert
-- which increments the user's post_count
INSERT INTO Posts (user_id, content, image_url)
VALUES (1, 'New post!', 'image.jpg');

-- Verify the trigger worked
SELECT user_id, post_count FROM Users WHERE user_id = 1;
```

**From Node.js:**
```javascript
const createPost = async (userId, content, imageUrl) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    await connection.beginTransaction();
    
    // Insert post - trigger will update user's post_count
    const [result] = await connection.query(
      'INSERT INTO Posts (user_id, content, image_url) VALUES (?, ?, ?)',
      [userId, content, imageUrl]
    );
    
    await connection.commit();
    return result.insertId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    await connection.end();
  }
};
```

#### Trigger Example 2: Like Creation (Invokes after_like_insert)
```sql
-- This INSERT will automatically trigger after_like_insert
-- which increments the post's likes_count
INSERT INTO Likes (user_id, post_id, like_type)
VALUES (2, 1, 'post');

-- Verify the trigger worked
SELECT post_id, likes_count FROM Posts WHERE post_id = 1;
```

**From Node.js:**
```javascript
const likePost = async (userId, postId) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    // Insert like - trigger will update post's likes_count
    await connection.query(
      'INSERT INTO Likes (user_id, post_id, like_type) VALUES (?, ?, ?)',
      [userId, postId, 'post']
    );
    return { success: true };
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      throw new Error('Already liked');
    }
    throw error;
  } finally {
    await connection.end();
  }
};
```

#### Trigger Example 3: Comment Creation (Invokes after_comment_insert)
```sql
-- This INSERT will automatically trigger after_comment_insert
-- which increments the post's comments_count
INSERT INTO Comments (post_id, user_id, content)
VALUES (1, 2, 'Great post!');

-- Verify the trigger worked
SELECT post_id, comments_count FROM Posts WHERE post_id = 1;
```

**From Node.js:**
```javascript
const addComment = async (postId, userId, content) => {
  const connection = await mysql.createConnection(dbConfig);
  
  try {
    // Insert comment - trigger will update post's comments_count
    const [result] = await connection.query(
      'INSERT INTO Comments (post_id, user_id, content) VALUES (?, ?, ?)',
      [postId, userId, content]
    );
    return result.insertId;
  } finally {
    await connection.end();
  }
};
```

### 10.4 API Controller Examples

#### User Controller - Registration
```javascript
const register = async (req, res) => {
  const { firstName, lastName, email, password, dateOfBirth } = req.body;
  
  try {
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Insert user
    const [result] = await db.query(
      `INSERT INTO Users (first_name, last_name, email, password_hash, date_of_birth)
       VALUES (?, ?, ?, ?, ?)`,
      [firstName, lastName, email, hashedPassword, dateOfBirth]
    );
    
    res.status(201).json({
      message: 'User registered successfully',
      userId: result.insertId
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};
```

#### Post Controller - Create Post
```javascript
const createPost = async (req, res) => {
  const { content, imageUrl, videoUrl } = req.body;
  const userId = req.user.id; // From JWT middleware
  
  try {
    const [result] = await db.query(
      'INSERT INTO Posts (user_id, content, image_url, video_url) VALUES (?, ?, ?, ?)',
      [userId, content, imageUrl, videoUrl]
    );
    
    res.status(201).json({
      message: 'Post created successfully',
      postId: result.insertId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

---

## 11. CONCLUSION

### 11.1 Project Summary

The **Social Feed Application** successfully demonstrates the implementation of a comprehensive database management system for a modern social media platform. The project encompasses:

1. **Well-Designed Database Schema**
   - 8 normalized tables in Third Normal Form (3NF)
   - Proper foreign key relationships and constraints
   - Efficient indexing for optimized queries

2. **Advanced Database Features**
   - 6 triggers for automatic data maintenance
   - 3 stored procedures for complex operations
   - 3 stored functions for computed values
   - Complex queries including joins, nested queries, and aggregates

3. **Full-Stack Implementation**
   - RESTful API with Express.js
   - React frontend with modern UI/UX
   - JWT-based authentication
   - Real-time data updates

4. **Security & Best Practices**
   - Password hashing with bcrypt
   - SQL injection prevention
   - Input validation and sanitization
   - Proper error handling

### 11.2 Learning Outcomes

Through this project, the team gained hands-on experience in:

- Database design and normalization techniques
- SQL programming (DDL, DML, DCL)
- Stored procedures, functions, and triggers
- Complex query optimization
- Full-stack web development
- API design and implementation
- Authentication and authorization
- Frontend-backend integration

### 11.3 Key Features Implemented

✅ User authentication and authorization  
✅ Post creation with media support  
✅ Comment system with nested replies  
✅ Like system for posts and comments  
✅ Friend request and follower system  
✅ Real-time notifications  
✅ Admin dashboard with statistics  
✅ Responsive UI design  
✅ Automated data integrity with triggers  
✅ Optimized database queries  

### 11.4 Future Enhancements

Potential improvements for the application:

1. **Real-time Features**
   - WebSocket integration for live updates
   - Real-time chat messaging
   - Live notification push

2. **Advanced Features**
   - Post sharing functionality
   - Hashtag system
   - User mentions
   - Story feature (24-hour posts)
   - Video/Image upload to cloud storage

3. **Performance Optimization**
   - Redis caching layer
   - Database query optimization
   - CDN for media files
   - Lazy loading and code splitting

4. **Analytics**
   - User behavior tracking
   - Post engagement analytics
   - Trending topics
   - User recommendation system

### 11.5 Technologies Mastered

- **Database:** MySQL 8.0, SQL Programming
- **Backend:** Node.js, Express.js, RESTful APIs
- **Frontend:** React.js, Tailwind CSS
- **Authentication:** JWT, bcrypt
- **Tools:** Git, Postman, MySQL Workbench

### 11.6 Acknowledgments

We would like to express our gratitude to:
- Our project guide for valuable guidance and support
- The faculty members for their technical expertise
- Our institution for providing necessary resources
- The open-source community for excellent tools and libraries

---

## APPENDIX

### A. Database Statistics

- **Total Tables:** 8
- **Total Triggers:** 6
- **Total Procedures:** 3
- **Total Functions:** 3
- **Sample Data:** 25+ users, 35+ posts, 50+ comments

### B. Repository Structure

```
Social-Feed-Application/
├── client/              # React frontend
├── server/              # Node.js backend
├── images/              # Screenshots
├── README.md
├── PROJECT_DOCUMENTATION.md
└── PROJECT_REPORT.md   # This document
```

### C. References

1. MySQL 8.0 Documentation - https://dev.mysql.com/doc/
2. Express.js Guide - https://expressjs.com/
3. React Documentation - https://react.dev/
4. JWT Authentication - https://jwt.io/
5. Database Normalization - Academic textbooks and resources

---

**END OF REPORT**

---

**Submitted By:**  
1. Chandan R - PES1UG23AM917  
2. Sourabh S M - PES1UG23AM313

**Submitted To:**  
[Professor Name]  
Department of Computer Science and Engineering  
[Institution Name]

**GitHub Repository:**  
https://github.com/Sourabh-coder369/Social-Feed-Application

**Date:** November 11, 2025
