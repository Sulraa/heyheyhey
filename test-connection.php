<?php
/**
 * Test Database Connection
 * Open this file in your browser to test if PHP can connect to MySQL
 */

require_once 'config.php';

echo "<h2>Minecraft Voting System - Connection Test</h2>";
echo "<pre>";

try {
    $conn = getDBConnection();
    
    if ($conn->connect_error) {
        echo "❌ Connection failed: " . $conn->connect_error . "\n";
    } else {
        echo "✅ Database connection successful!\n\n";
        
        // Check if database exists
        $result = $conn->query("SELECT DATABASE()");
        $row = $result->fetch_array();
        echo "📊 Current database: " . ($row[0] ?? 'Not selected') . "\n\n";
        
        // Check if users table exists
        $result = $conn->query("SHOW TABLES LIKE 'users'");
        if ($result->num_rows > 0) {
            echo "✅ Users table exists\n";
            
            // Count users
            $result = $conn->query("SELECT COUNT(*) as count FROM users");
            $row = $result->fetch_assoc();
            echo "👥 Total users: " . $row['count'] . "\n";
            
            // Show users
            $result = $conn->query("SELECT id, full_name, email, role FROM users LIMIT 5");
            if ($result->num_rows > 0) {
                echo "\n📋 Users in database:\n";
                while ($row = $result->fetch_assoc()) {
                    echo "   - {$row['full_name']} ({$row['email']}) - {$row['role']}\n";
                }
            }
        } else {
            echo "⚠️  Users table does not exist (will be created on first API call)\n";
        }
        
        $conn->close();
    }
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}

echo "</pre>";
echo "<p><a href='index.html'>← Go to Login Page</a></p>";
?>
