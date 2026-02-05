<?php
// Database Configuration
// Update these values to match your MySQL setup

define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASSWORD', '');
define('DB_NAME', 'minecraft_voting');

// Create database connection
function getDBConnection() {
    try {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME);
        
        if ($conn->connect_error) {
            // Try to create database if it doesn't exist
            $conn = new mysqli(DB_HOST, DB_USER, DB_PASSWORD);
            if ($conn->connect_error) {
                throw new Exception("Connection failed: " . $conn->connect_error);
            }
            
            // Create database
            $conn->query("CREATE DATABASE IF NOT EXISTS " . DB_NAME);
            $conn->close();
            
            // Connect to the database
            $conn = new mysqli(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME);
        }
        
        // Set charset to utf8
        $conn->set_charset("utf8mb4");
        
        return $conn;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database connection failed']);
        exit;
    }
}

// Initialize database tables
function initializeDatabase() {
    $conn = getDBConnection();
    
    // Create users table
    $sql = "CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )";
    
    $conn->query($sql);
    
    // Create index
    $conn->query("CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)");
    
    // Create default admin user (password: admin123)
    $adminHash = password_hash('admin123', PASSWORD_BCRYPT);
    $stmt = $conn->prepare("INSERT IGNORE INTO users (full_name, email, password, role) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $fullName, $email, $password, $role);
    $fullName = 'Admin User';
    $email = 'admin@minecraft.com';
    $password = $adminHash;
    $role = 'admin';
    $stmt->execute();
    
    // Create default user (password: user123)
    $userHash = password_hash('user123', PASSWORD_BCRYPT);
    $fullName = 'Test User';
    $email = 'user@minecraft.com';
    $password = $userHash;
    $role = 'user';
    $stmt->execute();
    
    $stmt->close();
    $conn->close();
}

// Initialize on first include
initializeDatabase();
