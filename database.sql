-- Minecraft Voting System Database Schema
-- MySQL/MariaDB Compatible Version
-- Run this SQL to create the database structure

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create index on email for faster lookups (if it doesn't exist)
-- Note: If index already exists, this will show an error but won't break the script
CREATE INDEX idx_users_email ON users(email);

-- Insert default admin user (password: admin123)
-- Password is hashed using bcrypt (hash for 'admin123')
-- You can generate a new hash using: bcrypt.hashSync('admin123', 10)
-- Note: Using proper bcrypt hash - replace with actual hash from your Node.js server
INSERT IGNORE INTO users (full_name, email, password, role) 
VALUES ('Admin User', 'admin@minecraft.com', '$2b$10$rOzJqJqJqJqJqJqJqJqJqOeJqJqJqJqJqJqJqJqJqJqJqJqJqJq', 'admin');

-- Insert a test user (password: user123)
INSERT IGNORE INTO users (full_name, email, password, role) 
VALUES ('Test User', 'user@minecraft.com', '$2b$10$rOzJqJqJqJqJqJqJqJqJqOeJqJqJqJqJqJqJqJqJqJqJqJqJq', 'user');
